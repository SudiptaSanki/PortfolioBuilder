import { ALL as ITEMS, BY_ID as BYID } from "../core/engine.js";
import { paletteFor } from "../core/live-tokens.js";
import { toast } from "../core/ui.js";
import { LAB_PALETTES } from "./palettes.js";
import {
  PALS, TONES, TRADITIONS, SLOTS, SLOT, candidates, defaultFor, DEFAULT_IDS, TEXT_DEFAULT,
  pieceOf, themeCss, build, tokenCss
} from "./composer.js";
import { tailwindDoc, reactDoc, nextDoc } from "./lab-export.js";
import { tokenDoc } from "./tokens-export.js";
import { luma, tokens } from "./composer.js";
import { paletteReport } from "./contrast.js";

/* ============================================================
   PAGE LAB — the interface: seven slots, the picker drawer, the
   live preview frame, 128 palettes, the code panel and routing.
   ============================================================ */

/* ---------------- lab state ---------------- */
function fresh() {
  var slots = {};
  SLOTS.forEach(function (s) { slots[s.key] = { on: true, id: defaultFor(s.key) }; });
  return {
    order: ["nav", "hero", "cursor", "buttons", "cards", "proof", "footer"],
    slots: slots,
    text: { head: TEXT_DEFAULT.head, sub: TEXT_DEFAULT.sub, eyebrow: TEXT_DEFAULT.eyebrow },
    pal: 0,
    mode: "all", tone: "all", trad: "all", q: "",
    device: "desktop", panel: "sections", flavour: "Complete HTML", tokenKind: "root"
  };
}

var S = null;

export function restore() {
  try {
    var raw = localStorage.getItem("effects-shelf-lab-v2");
    if (!raw) return;
    var o = JSON.parse(raw);
    if (!o || !o.slots) return;
    var base = fresh();
    SLOTS.forEach(function (s) {
      var got = o.slots[s.key];
      if (!got) return;
      var id = BYID[got.id] ? got.id : base.slots[s.key].id;
      base.slots[s.key] = { on: got.on !== false, id: id };
    });
    if (o.order && o.order.length === SLOTS.length) {
      var ok = o.order.every(function (k) { return SLOT[k]; }) &&
        SLOTS.every(function (s) { return o.order.indexOf(s.key) !== -1; });
      if (ok) base.order = o.order.slice();
    }
    if (o.text) {
      base.text.head = String(o.text.head || base.text.head).slice(0, 90);
      base.text.sub = String(o.text.sub || base.text.sub).slice(0, 160);
      base.text.eyebrow = String(o.text.eyebrow || base.text.eyebrow).slice(0, 40);
    }
    if (typeof o.pal === "number" && PALS[o.pal]) base.pal = o.pal;
    if (o.device) base.device = o.device;
    if (o.tokenKind === "theme" || o.tokenKind === "root") base.tokenKind = o.tokenKind;
    S = base;
  } catch (e) {}
}
function save() {
  try { localStorage.setItem("effects-shelf-lab-v2", JSON.stringify(S)); } catch (e) {}
}


/* ---------------- view ---------------- */
function el(id) { return document.getElementById(id); }
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

var CUR = null;
var frame = el("labFrame");
var frameIn = el("labFrameIn");
var frameWrap = el("labFrameWrap");

function frameDoc() {
  try { return frame && frame.contentDocument ? frame.contentDocument : null; } catch (e) { return null; }
}
function setVars(doc, tk) {
  var st = doc.documentElement.style;
  st.colorScheme = tk.mode === "dark" ? "dark" : "light";
  st.setProperty("--lab-bg", tk.bg);
  st.setProperty("--lab-surface", tk.surface);
  st.setProperty("--lab-surface-2", tk.surface2);
  st.setProperty("--lab-accent", tk.accent);
  st.setProperty("--lab-accent-dark", tk.accentDark);
  st.setProperty("--lab-accent-soft", tk.accentSoft);
  st.setProperty("--lab-accent-glow", tk.accentGlow);
  st.setProperty("--lab-accent-ink", tk.accentInk);
  st.setProperty("--lab-text", tk.text);
  st.setProperty("--lab-muted", tk.muted);
  st.setProperty("--lab-line", tk.line);
  st.setProperty("--accent", tk.accent);
  st.setProperty("--accent-dark", tk.accentDark);
  st.setProperty("--accent-soft", tk.accentSoft);
  st.setProperty("--accent-glow", tk.accentGlow);
  st.setProperty("--accent-ink", tk.accentInk);
  try {
    doc.querySelectorAll(".lp-slot").forEach(function (slot) {
      slot.dispatchEvent(new CustomEvent("pg:tune"));
    });
  } catch (e) {}
}

function render() {
  CUR = build(S);
  renderBadges();
  if (S.panel === "code") paintCode();
  layoutFrame();
}
function rebuilt() {
  render();
  frame.srcdoc = CUR.html;
  save();
}
function applyPalette() {
  CUR = build(S);
  var doc = frameDoc();
  if (doc && doc.documentElement && frame.srcdoc) setVars(doc, CUR.tk);
  else frame.srcdoc = CUR.html;
  renderPaletteHeader();
  renderPalettes();
  renderBadges();
  if (S.panel === "code") paintCode();
}

function layoutFrame() {
  if (!frameWrap) return;
  var availW = Math.max(240, frameWrap.clientWidth - 26);
  var availH = Math.max(240, frameWrap.clientHeight - 26);
  var W = S.device === "mobile" ? 390 : S.device === "tablet" ? 768 : Math.round(availW);
  var scale = Math.min(1, availW / W);
  var visW = W * scale;
  frameIn.style.width = W + "px";
  frameIn.style.height = Math.round(availH / scale) + "px";
  frameIn.style.transformOrigin = "top left";
  frameIn.style.transform = scale < 1 ? "scale(" + scale + ")" : "none";
  frameIn.style.left = Math.max(0, Math.round((frameWrap.clientWidth - visW) / 2)) + "px";
  frameWrap.classList.toggle("is-mobile", S.device === "mobile");
  frameWrap.classList.toggle("is-tablet", S.device === "tablet");
}

function renderBadges() {
  var pal = PALS[S.pal] || PALS[0];
  var n = 0;
  S.order.forEach(function (k) { if (S.slots[k] && S.slots[k].on) n++; });
  el("labBadges").innerHTML =
    '<span class="lab-badge">' + n + " sections</span>" +
    '<span class="lab-badge">' + esc(pal.name) + "</span>" +
    '<span class="lab-badge lab-badge-mode">' + pal.mode + "</span>" +
    '<span class="lab-badge">60 · 30 · 10</span>';
}

/* ---------------- slots ---------------- */
function renderSlots() {
  var box = el("labSlots");
  box.textContent = "";
  S.order.forEach(function (key, i) {
    var slot = SLOT[key], st = S.slots[key];
    var m = BYID[st.id];
    var row = document.createElement("div");
    row.className = "lab-slot-row" + (st.on ? "" : " is-off") + (key === "cursor" ? " is-overlay" : "");
    row.dataset.key = key;

    var sw = document.createElement("button");
    sw.type = "button";
    sw.className = "lab-switch";
    sw.setAttribute("role", "switch");
    sw.setAttribute("aria-checked", st.on ? "true" : "false");
    sw.setAttribute("aria-label", (st.on ? "Hide " : "Show ") + slot.label);
    sw.dataset.act = "toggle";
    sw.innerHTML = "<i></i>";
    row.appendChild(sw);

    var mid = document.createElement("div");
    mid.className = "lab-slot-mid";
    var lab = document.createElement("span");
    lab.className = "lab-slot-label";
    lab.innerHTML = "<b>" + (i + 1) + "</b> " + esc(slot.label) + (key === "cursor" ? ' <em class="lab-ov">overlay</em>' : "");
    var pick = document.createElement("button");
    pick.type = "button";
    pick.className = "lab-slot-pick";
    pick.dataset.act = "pick";
    pick.title = "Pick a different piece for " + slot.label;
    pick.innerHTML = "<span>" + esc(m ? m.name : "None") + "</span><em>" + esc(m ? m.cat : "") + "</em>";
    mid.appendChild(lab);
    mid.appendChild(pick);
    row.appendChild(mid);

    var ctl = document.createElement("div");
    ctl.className = "lab-slot-ctls";
    ctl.innerHTML =
      '<button type="button" data-act="up" title="Move up" aria-label="Move ' + esc(slot.label) + ' up"' + (i === 0 ? " disabled" : "") + ">↑</button>" +
      '<button type="button" data-act="down" title="Move down" aria-label="Move ' + esc(slot.label) + ' down"' + (i === S.order.length - 1 ? " disabled" : "") + ">↓</button>" +
      '<button type="button" data-act="shuffle" title="Shuffle this section" aria-label="Shuffle ' + esc(slot.label) + '">⤨</button>';
    row.appendChild(ctl);
    box.appendChild(row);
  });
  el("labHead").value = S.text.head;
  el("labSub").value = S.text.sub;
  el("labEyebrow").value = S.text.eyebrow;
}

el("labSlots").addEventListener("click", function (e) {
  var btn = e.target.closest("[data-act]");
  if (!btn) return;
  var row = btn.closest(".lab-slot-row");
  var key = row.dataset.key;
  var act = btn.dataset.act;
  if (act === "toggle") {
    S.slots[key].on = !S.slots[key].on;
    renderSlots(); rebuilt();
  } else if (act === "pick") {
    openDrawer(key);
  } else if (act === "up" || act === "down") {
    var i = S.order.indexOf(key);
    var j = act === "up" ? i - 1 : i + 1;
    if (j < 0 || j >= S.order.length) return;
    S.order.splice(i, 1);
    S.order.splice(j, 0, key);
    renderSlots(); rebuilt();
  } else if (act === "shuffle") {
    shuffleSlot(key);
    renderSlots(); rebuilt();
    toast((BYID[S.slots[key].id] || {}).name + " placed");
  }
});

function shuffleSlot(key) {
  var c = candidates(key);
  if (!c.length) return;
  var cur = S.slots[key].id;
  var pool = c.filter(function (m) { return m.id !== cur; });
  if (!pool.length) pool = c;
  S.slots[key].id = pool[Math.floor(Math.random() * pool.length)].id;
}
function shufflePage() {
  SLOTS.forEach(function (s) { shuffleSlot(s.key); });
  renderSlots(); rebuilt();
  toast("Shuffled every section");
}

["labHead", "labSub", "labEyebrow"].forEach(function (id) {
  var input = el(id);
  var key = id === "labHead" ? "head" : id === "labSub" ? "sub" : "eyebrow";
  var t = null;
  input.addEventListener("input", function () {
    S.text[key] = input.value;
    clearTimeout(t);
    t = setTimeout(function () { rebuilt(); }, 280);
  });
});

/* ---------------- palettes ---------------- */
function renderPaletteHeader() {
  var pal = PALS[S.pal] || PALS[0];
  el("labPalName").textContent = pal.name + " · " + pal.mode + " · " + pal.tone;
  el("labRatioBar").querySelector(".r60").style.background = pal.tk.bg;
  el("labRatioBar").querySelector(".r30").style.background = pal.tk.surface;
  el("labRatioBar").querySelector(".r10").style.background = pal.tk.accent;
  el("labPickBg").value = pal.tk.bg;
  el("labPickSurface").value = pal.tk.surface;
  el("labPickAccent").value = pal.tk.accent;
  el("labPickBgHex").textContent = pal.tk.bg.toUpperCase();
  el("labPickSurfaceHex").textContent = pal.tk.surface.toUpperCase();
  el("labPickAccentHex").textContent = pal.tk.accent.toUpperCase();
  el("labPalCount").textContent = PALS.length;
  renderContrast(pal);
}

/* What the picked palette actually scores: WCAG 2.1 ratios with their
   grade, APCA Lc for the same pairs, and the source it comes from. */
function renderContrast(pal) {
  var box = el("labContrast");
  if (!box) return;
  var rows = paletteReport(pal.tk);
  box.innerHTML = rows.map(function (r) {
    var cls = r.grade === "AAA" ? "g-aaa" : r.grade === "AA" ? "g-aa" : r.grade === "AA large" ? "g-aal" : "g-fail";
    var lc = Math.abs(r.apca).toFixed(0);
    var lcCls = Math.abs(r.apca) >= 75 ? "g-aaa" : Math.abs(r.apca) >= 60 ? "g-aa" : Math.abs(r.apca) >= 45 ? "g-aal" : "g-fail";
    return '<div class="lab-cx-row" title="' + esc(r.fg + " on " + r.bg) + '">' +
      '<span class="lab-cx-lab">' + esc(r.label) + '</span>' +
      '<span class="lab-cx-w"><b>' + r.wcag.toFixed(1) + ':1</b><em class="lab-grade ' + cls + '">' + r.grade + '</em></span>' +
      '<span class="lab-cx-a"><i class="lab-grade ' + lcCls + '">Lc ' + lc + '</i></span></div>';
  }).join("");
  var src = el("labSrc");
  if (src) {
    var note = pal.note || (pal.trad === "Core UI"
      ? "A house palette: three colours on a 60-30-10 split, with text derived to a contrast floor."
      : "");
    src.innerHTML = '<b>' + esc(pal.trad) + '</b>' + (note ? ' · ' + esc(note) : "");
  }
}

function filtered() {
  var q = S.q.trim().toLowerCase();
  return PALS.filter(function (p) {
    if (S.mode !== "all" && p.mode !== S.mode) return false;
    if (S.tone !== "all" && p.tone !== S.tone) return false;
    if (S.trad !== "all" && p.trad !== S.trad) return false;
    if (q && (p.name + " " + p.tone + " " + p.mode + " " + p.trad + " " + p.bg + " " + p.accent).toLowerCase().indexOf(q) === -1) return false;
    return true;
  });
}
function renderTraditions() {
  var box = el("labTraditions");
  if (!box) return;
  box.innerHTML = '<button type="button" class="lab-trad' + (S.trad === "all" ? " on" : "") + '" data-trad="all">All sources</button>' +
    TRADITIONS.map(function (t) {
      return '<button type="button" class="lab-trad' + (S.trad === t ? " on" : "") + '" data-trad="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");
}
function renderTones() {
  el("labTones").innerHTML =
    '<button type="button" class="lab-tone' + (S.tone === "all" ? " on" : "") + '" data-tone="all">All tones</button>' +
    TONES.map(function (t) {
      return '<button type="button" class="lab-tone' + (S.tone === t ? " on" : "") + '" data-tone="' + esc(t) + '">' + esc(t) + "</button>";
    }).join("");
}
function renderPalettes() {
  var list = filtered();
  var box = el("labPalettes");
  if (!list.length) {
    box.innerHTML = '<p class="lab-empty">No palette matches that. Try another word or tone.</p>';
    return;
  }
  box.innerHTML = list.map(function (p) {
    return '<button type="button" class="lab-pal' + (p.i === S.pal ? " on" : "") + '" data-i="' + p.i + '" title="' + esc(p.name + " · " + p.tone) + '">' +
      '<span class="lab-pal-strip"><i style="width:60%;background:' + p.tk.bg + '"></i>' +
      '<i style="width:30%;background:' + p.tk.surface + '"></i>' +
      '<i style="width:10%;background:' + p.tk.accent + '"></i></span>' +
      '<span class="lab-pal-foot"><b>' + esc(p.name) + "</b><em>" + p.mode + " · " + esc(p.tone.split(" / ")[0]) + "</em></span>" +
      "</button>";
  }).join("");
}

el("labPalettes").addEventListener("click", function (e) {
  var b = e.target.closest(".lab-pal");
  if (!b) return;
  var i = Number(b.dataset.i);
  if (isNaN(i) || !PALS[i]) return;
  S.pal = i;
  applyPalette();
  save();
  toast(PALS[i].name + " · " + PALS[i].mode + " applied");
});
el("labMode").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  S.mode = b.dataset.mode;
  el("labMode").querySelectorAll("button").forEach(function (x) {
    var on = x === b;
    x.classList.toggle("on", on);
    x.setAttribute("aria-pressed", on ? "true" : "false");
  });
  renderPalettes();
});
el("labTones").addEventListener("click", function (e) {
  var b = e.target.closest(".lab-tone");
  if (!b) return;
  S.tone = b.dataset.tone;
  renderTones();
  renderPalettes();
});
var tradBox = el("labTraditions");
if (tradBox) {
  tradBox.addEventListener("click", function (e) {
    var b = e.target.closest(".lab-trad");
    if (!b) return;
    S.trad = b.dataset.trad;
    renderTraditions();
    renderPalettes();
  });
}
var palTimer = null;
el("labPalSearch").addEventListener("input", function (e) {
  var v = e.target.value;
  clearTimeout(palTimer);
  palTimer = setTimeout(function () { S.q = v; renderPalettes(); }, 120);
});

var customPal = null;
function editColour(which, hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return;
  var base = PALS[S.pal] || PALS[0];
  if (!customPal) {
    customPal = { i: PALS.length, name: "Custom", tone: base.tone, mode: base.mode,
      bg: base.tk.bg, surface: base.tk.surface, accent: base.tk.accent, custom: true,
      trad: "Custom", note: "Built from the colour picks above, starting from " + base.name + "." };
    customPal.tk = tokens(customPal);
    PALS.push(customPal);
  } else if (S.pal !== customPal.i) {
    customPal.bg = base.tk.bg;
    customPal.surface = base.tk.surface;
    customPal.accent = base.tk.accent;
    customPal.tone = base.tone;
    customPal.note = "Built from the colour picks above, starting from " + base.name + ".";
  }
  customPal[which] = hex.toLowerCase();
  customPal.mode = luma(customPal.bg) > 0.45 ? "light" : "dark";
  customPal.tk = tokens(customPal);
  customPal.name = "Custom · " + base.name.replace(/^Custom · /, "");
  S.pal = customPal.i;
  applyPalette();
  save();
}
el("labPickBg").addEventListener("input", function (e) { editColour("bg", e.target.value); });
el("labPickSurface").addEventListener("input", function (e) { editColour("surface", e.target.value); });
el("labPickAccent").addEventListener("input", function (e) { editColour("accent", e.target.value); });

/* ---------------- picker drawer ---------------- */
var DW = { key: null, q: "", page: 1, per: 12 };
function openDrawer(key) {
  if (!SLOT[key]) return;
  DW.key = key; DW.q = ""; DW.page = 1;
  var slot = SLOT[key];
  var m = BYID[S.slots[key].id];
  el("labDrawerTitle").textContent = "Pick a " + slot.label.toLowerCase();
  el("labDrawerSub").textContent = "From " + slot.cats.join(" · ") + " — now showing " + (m ? m.name : "nothing") + ".";
  el("labDrawerSearch").value = "";
  el("labDrawer").hidden = false;
  renderDrawer();
  setTimeout(function () { try { el("labDrawerSearch").focus(); } catch (e) {} }, 40);
}
function closeDrawer() {
  el("labDrawer").hidden = true;
  if (DW.key) {
    var row = el("labSlots").querySelector('.lab-slot-row[data-key="' + DW.key + '"]');
    if (row) { var b = row.querySelector(".lab-slot-pick"); if (b) b.focus(); }
  }
  DW.key = null;
}
function drawerList() {
  var c = candidates(DW.key);
  var q = DW.q.trim().toLowerCase();
  if (!q) return c;
  return c.filter(function (m) {
    return (m.name + " " + m.cat + " " + (m.spec || []).join(" ") + " " + m.id).toLowerCase().indexOf(q) !== -1;
  });
}
function renderDrawer() {
  var list = drawerList();
  var pages = Math.max(1, Math.ceil(list.length / DW.per));
  if (DW.page > pages) DW.page = pages;
  var slice = list.slice((DW.page - 1) * DW.per, DW.page * DW.per);
  var grid = el("labDrawerGrid");
  var style = document.getElementById("labDrawerStyle");
  if (!style) { style = document.createElement("style"); style.id = "labDrawerStyle"; document.head.appendChild(style); }
  var css = [];
  grid.innerHTML = slice.map(function (m, i) {
    var p = pieceOf(m, "pkw" + i);
    css.push(themeCss(p.css));
    return '<div class="lab-dcard' + (m.id === S.slots[DW.key].id ? " on" : "") + '" role="button" tabindex="0" data-id="' + esc(m.id) + '">' +
      '<div class="lab-dview"><div class="lab-dinner">' + p.html + "</div></div>" +
      '<div class="lab-dmeta"><b>' + esc(m.name) + "</b><em>" + esc(m.cat) +
      (m.kind === "gen" && m.spec ? " · " + esc(m.spec[0]) : " · curated") + "</em></div>" +
      "</div>";
  }).join("");
  style.textContent = css.join("\n");
  el("labDrawerPage").textContent = list.length + " pieces · page " + DW.page + " of " + pages;
  el("labDrawerPrev").disabled = DW.page === 1;
  el("labDrawerNext").disabled = DW.page === pages;
}
el("labDrawerGrid").addEventListener("click", function (e) {
  var b = e.target.closest(".lab-dcard");
  if (!b || !DW.key) return;
  var key = DW.key;
  S.slots[key].on = true;
  S.slots[key].id = b.dataset.id;
  var name = (BYID[b.dataset.id] || {}).name || "Piece";
  closeDrawer();
  renderSlots(); rebuilt();
  toast(name + " placed");
});
el("labDrawerGrid").addEventListener("keydown", function (e) {
  if (e.key !== "Enter" && e.key !== " ") return;
  var b = e.target.closest(".lab-dcard");
  if (!b) return;
  e.preventDefault();
  b.click();
});
el("labDrawerSearch").addEventListener("input", function (e) { DW.q = e.target.value; DW.page = 1; renderDrawer(); });
el("labDrawerPrev").addEventListener("click", function () { if (DW.page > 1) { DW.page--; renderDrawer(); } });
el("labDrawerNext").addEventListener("click", function () { DW.page++; renderDrawer(); });
el("labDrawerClose").addEventListener("click", closeDrawer);
el("labDrawerVeil").addEventListener("click", closeDrawer);

/* ---------------- code ---------------- */
var FLAVOURS = ["Complete HTML", "CSS", "Tailwind", "React JSX", "Next.js (app/page.tsx)", "Tokens"];
function downloadName() {
  if (S.flavour === "Tokens") return "tokens.css";
  return "my-page.html";
}

function codeFor(flavour) {
  if (!CUR) CUR = build(S);
  if (flavour === "CSS") {
    return "/* CSS for the page you composed in the Effects Shelf Page Lab.\n" +
      "   Palette: " + CUR.pal.name + " (" + CUR.pal.mode + " · " + CUR.pal.tone + ")\n" +
      "   60% primary surface · 30% secondary surface · 10% accent — all of it in the tokens below. */\n\n" +
      CUR.css;
  }
  if (flavour === "Tailwind") return tailwindDoc(CUR, S);
  if (flavour === "React JSX") return reactDoc(CUR);
  if (flavour === "Next.js (app/page.tsx)") return nextDoc(CUR);
  if (flavour === "Tokens") return tokenDoc(S.tokenKind, CUR.tk, CUR.pal);
  return CUR.html;
}
function paintCode() {
  if (FLAVOURS.indexOf(S.flavour) === -1) S.flavour = "Complete HTML";
  var tokensOn = S.flavour === "Tokens";
  el("labCodeTabs").innerHTML = FLAVOURS.map(function (f) {
    return '<button type="button" class="lab-ctab' + (f === S.flavour ? " active" : "") + '" data-f="' + esc(f) + '">' + esc(f) + "</button>";
  }).join("");
  var seg = el("labTokenSeg");
  if (seg) {
    seg.hidden = !tokensOn;
    seg.querySelectorAll("button").forEach(function (b) {
      var on = b.dataset.token === S.tokenKind;
      b.classList.toggle("on", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }
  el("labCopy").textContent = tokensOn ? "Copy tokens" : "Copy code";
  el("labDownload").textContent = "Download " + downloadName();
  el("labCode").textContent = codeFor(S.flavour);
}
el("labCodeTabs").addEventListener("click", function (e) {
  var b = e.target.closest(".lab-ctab");
  if (!b) return;
  S.flavour = b.dataset.f;
  paintCode();
});
var tokenSeg = el("labTokenSeg");
if (tokenSeg) {
  tokenSeg.addEventListener("click", function (e) {
    var b = e.target.closest("button");
    if (!b || !b.dataset.token) return;
    S.tokenKind = b.dataset.token;
    save();
    paintCode();
  });
}
function copy(text, label) {
  function done() { toast(label + " copied — " + PALS[S.pal].name); }
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
    document.body.appendChild(ta); ta.select();
    try { document.execCommand("copy"); done(); } catch (e) { toast("Copy blocked — select the code instead"); }
    document.body.removeChild(ta);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
  else fallback();
}
el("labCopy").addEventListener("click", function () { copy(codeFor(S.flavour), S.flavour); });

function download() {
  if (!CUR) CUR = build(S);
  var isTokens = S.flavour === "Tokens";
  var text = isTokens ? codeFor("Tokens") : CUR.html;
  var name = downloadName();
  var blob = new Blob([text], { type: isTokens ? "text/css;charset=utf-8" : "text/html;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var a = document.createElement("a");
  a.href = url; a.download = name;
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 500);
  toast(name + " downloaded");
}
el("labDownload").addEventListener("click", download);

function openFull() {
  if (!CUR) CUR = build(S);
  var safeDocJson = JSON.stringify(String(CUR.html || "")).replace(/<\/(script|style)/gi, "<\\/$1").replace(/<!--/g, "<\\!--");
  var shellHtml = '<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<meta http-equiv="Content-Security-Policy" content="default-src \'none\'; script-src \'unsafe-inline\'; style-src \'unsafe-inline\'; frame-src \'self\' blob: data: about:; child-src \'self\' blob: data: about:;">' +
    '<title>Page Lab Preview</title><style>html,body{margin:0;height:100%;overflow:hidden;background:#09090b}iframe{display:block;width:100vw;height:100vh;border:0}</style></head>' +
    '<body><iframe id="f" title="Sandboxed Page Lab Preview" sandbox="allow-scripts allow-forms" referrerpolicy="no-referrer"></iframe>' +
    '<script>document.getElementById("f").srcdoc=' + safeDocJson + ';</script></body></html>';
  var blob = new Blob([shellHtml], { type: "text/html;charset=utf-8" });
  var url = URL.createObjectURL(blob);
  var w = null;
  try { w = window.open(url, "_blank", "noopener,noreferrer"); } catch (e) { w = null; }
  if (!w) toast("Pop-up blocked. Use Download instead");
  else toast("Full sandboxed preview opened in a new window");
  setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
}
el("labFull").addEventListener("click", openFull);

/* ---------------- panel + device ---------------- */
function isNarrow() {
  try { return window.matchMedia("(max-width:980px)").matches; } catch (e) { return false; }
}
function setPanel(name) {
  S.panel = name;
  document.querySelectorAll("#lab .lab-tab").forEach(function (b) {
    var on = b.dataset.panel === name;
    b.classList.toggle("active", on);
    b.setAttribute("aria-selected", on ? "true" : "false");
  });
  el("labPanelSections").hidden = name !== "sections";
  el("labPanelPalette").hidden = name !== "palette";
  el("labPanelCode").hidden = name !== "code";
  el("labBody").classList.toggle("code-mode", name === "code");
  el("labBody").dataset.panel = name;
  el("lab").classList.toggle("is-preview", name === "preview");
  if (name === "palette") { renderPaletteHeader(); renderTraditions(); renderTones(); renderPalettes(); }
  if (name === "code") paintCode();
  layoutFrame();
}
document.querySelectorAll("#lab .lab-tab").forEach(function (b) {
  b.addEventListener("click", function () { setPanel(b.dataset.panel); });
});

el("labDevice").addEventListener("click", function (e) {
  var b = e.target.closest("button");
  if (!b) return;
  S.device = b.dataset.device;
  el("labDevice").querySelectorAll("button").forEach(function (x) {
    var on = x === b;
    x.classList.toggle("on", on);
    x.setAttribute("aria-pressed", on ? "true" : "false");
  });
  layoutFrame();
  save();
});

/* ---------------- open / close ---------------- */
var opened = false;
function show() {
  if (opened) return;
  opened = true;
  if (!S) S = fresh();
  restore();
  el("lab").hidden = false;
  document.body.classList.add("lab-mode");
  setPanel(isNarrow() ? "preview" : "sections");
  renderSlots();
  renderPaletteHeader();
  CUR = build(S);
  frame.srcdoc = CUR.html;
  renderBadges();
  setTimeout(function () { layoutFrame(); }, 60);
  document.title = "Page Lab — Effects Shelf";
  try { el("labBack").focus({ preventScroll: true }); } catch (e) {}
}
function hide() {
  if (!opened) return;
  opened = false;
  el("lab").hidden = true;
  document.body.classList.remove("lab-mode");
  closeDrawer();
  document.title = "Effects Shelf — " + ITEMS.length.toLocaleString("en-US") + " CSS & JS components, live and copyable";
  try { history.replaceState(null, "", location.pathname + location.search); } catch (e) { location.hash = ""; }
}
el("labBack").addEventListener("click", hide);
el("labClose").addEventListener("click", hide);
el("labShuffle").addEventListener("click", shufflePage);
el("labResetAll").addEventListener("click", function () {
  S = fresh(); customPal = null;
  renderSlots(); renderPaletteHeader(); renderPalettes();
  rebuilt();
  toast("Back to the starting page");
});
el("labNewWin").addEventListener("click", function () {
  var url = location.href.split("#")[0] + "#lab";
  var w = null;
  try { w = window.open(url, "_blank", "noopener"); } catch (e) {}
  if (!w) toast("Pop-up blocked — the address is " + url);
  else toast("Page Lab opened in a new window");
});

document.addEventListener("keydown", function (e) {
  if (!opened) return;
  if (e.key === "Escape") {
    if (!el("labDrawer").hidden) { closeDrawer(); return; }
    hide();
  }
});
window.addEventListener("resize", function () {
  if (!opened) return;
  if (!isNarrow() && S.panel === "preview") setPanel("sections");
  layoutFrame();
});

export const LAB = {
  open: show,
  close: hide,
  isOpen: function () { return opened; },
  state: function () { return S; },
  paletteCount: function () { return PALS.length; },
  palette: function () { return PALS[S.pal]; },
  setSlot: function (key, id) {
    if (!SLOT[key] || !BYID[id]) return false;
    S.slots[key] = { on: true, id: id };
    renderSlots(); rebuilt();
    return true;
  },
  toggle: function (key) {
    if (!SLOT[key]) return false;
    S.slots[key].on = !S.slots[key].on;
    renderSlots(); rebuilt();
    return S.slots[key].on;
  },
  move: function (key, delta) {
    var i = S.order.indexOf(key), j = i + delta;
    if (i < 0 || j < 0 || j >= S.order.length) return false;
    S.order.splice(i, 1); S.order.splice(j, 0, key);
    renderSlots(); rebuilt();
    return true;
  },
  setPalette: function (i) { if (!PALS[i]) return false; S.pal = i; applyPalette(); save(); return true; },
  setDevice: function (d) { S.device = d; layoutFrame(); return d; },
  setPanel: setPanel,
  setText: function (head, sub, eyebrow) {
    S.text.head = head == null ? S.text.head : head;
    S.text.sub = sub == null ? S.text.sub : sub;
    S.text.eyebrow = eyebrow == null ? S.text.eyebrow : eyebrow;
    renderSlots(); rebuilt();
  },
  code: function (flavour) { return codeFor(flavour || S.flavour); },
  tokens: function (kind) { return tokenDoc(kind || S.tokenKind, (CUR || build(S)).tk, (CUR || build(S)).pal); },
  setTokenKind: function (kind) {
    if (kind !== "root" && kind !== "theme") return false;
    S.tokenKind = kind; save(); paintCode(); return true;
  },
  setFlavour: function (f) {
    if (FLAVOURS.indexOf(f) === -1) return false;
    S.flavour = f; paintCode(); return true;
  },
  html: function () { return (CUR || build(S)).html; },
  candidates: function (key) { return candidates(key).length; },
  frame: function () { return frame; },
  layout: layoutFrame
};
