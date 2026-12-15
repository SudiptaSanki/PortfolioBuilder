import { SYMBOLS, SYM_CATS } from "./library.js";
import { toast } from "../core/ui.js";

/* ============================================================
   SYMBOLS PAGE — the CC0 library.

   One grid of marks, one format switch, three live controls and a
   click that copies. The preview and the copied code come from the
   same function, so what is on the tile is exactly what lands on the
   clipboard: SVG, a React component, a CSS data URI, or the plain
   character for the typographic entries.
   ============================================================ */

var section = document.getElementById("symbols");
var scrollEl = document.getElementById("symScroll");
var gridEl = document.getElementById("symGrid");
var detailEl = document.getElementById("symDetail");
var pillsEl = document.getElementById("symPills");
var emptyEl = document.getElementById("symEmpty");
var countEl = document.getElementById("symCount");
var searchEl = document.getElementById("symSearch");
var strokeEl = document.getElementById("symStroke");
var strokeValEl = document.getElementById("symStrokeVal");
var sizeEl = document.getElementById("symSize");
var sizeValEl = document.getElementById("symSizeVal");
var tintEl = document.getElementById("symTint");
var swatchesEl = document.getElementById("symSwatches");
var formatsEl = document.getElementById("symFormats");

var FORMAT_LABEL = { svg: "SVG", jsx: "JSX", css: "CSS", glyph: "symbol" };
var state = {
  cat: "all",
  term: "",
  format: "svg",
  size: 48,
  stroke: 1.5,
  tint: "auto",
  sel: null
};
var BY_ID = {};
SYMBOLS.forEach(function (s) { BY_ID[s.id] = s; });

/* ---------------- small helpers ---------------- */
function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}
function catOf(id) {
  for (var i = 0; i < SYM_CATS.length; i++) if (SYM_CATS[i].id === id) return SYM_CATS[i];
  return SYM_CATS[0];
}
function cssVar(name, fallback) {
  var v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  if (/^#[0-9a-f]{3}$/i.test(v)) {
    return "#" + v[1] + v[1] + v[2] + v[2] + v[3] + v[3];
  }
  return /^#[0-9a-f]{6}$/i.test(v) ? v : fallback;
}
function tintValue() {
  if (state.tint === "auto") return cssVar("--ink", "#17191f");
  if (state.tint === "accent") return cssVar("--accent", "#1d4ed8");
  return state.tint;
}
function isGlyph(item) { return !!item.g; }
function glyphHex(item) { return item.g.codePointAt(0).toString(16).toUpperCase(); }

/* ---------------- code builders ---------------- */
function innerFor(item, tint) {
  if (isGlyph(item)) {
    return '<text x="12" y="12" text-anchor="middle" dominant-baseline="central" ' +
      'font-family="Inter, system-ui, sans-serif" font-size="18" font-weight="600" fill="' + tint + '">' +
      esc(item.g) + "</text>";
  }
  return (item.d || "").replace(/currentColor/g, tint);
}

function svgFor(item, tint, size, stroke) {
  var solid = !!item.f;
  var open = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="' + size + '" height="' + size + '" ' +
    'fill="' + (solid || isGlyph(item) ? tint : "none") + '" stroke="' + (solid || isGlyph(item) ? "none" : tint) + '"' +
    (solid || isGlyph(item) ? "" : ' stroke-width="' + stroke + '" stroke-linecap="round" stroke-linejoin="round"') +
    ' role="img" aria-label="' + esc(item.n) + '">';
  return open + innerFor(item, tint) + "</svg>";
}

function toJsx(s) {
  return s
    .replace(/stroke-width=/g, "strokeWidth=")
    .replace(/stroke-linecap=/g, "strokeLinecap=")
    .replace(/stroke-linejoin=/g, "strokeLinejoin=")
    .replace(/stroke-dasharray=/g, "strokeDasharray=")
    .replace(/fill-rule=/g, "fillRule=")
    .replace(/clip-rule=/g, "clipRule=")
    .replace(/font-family=/g, "fontFamily=")
    .replace(/font-size=/g, "fontSize=")
    .replace(/font-weight=/g, "fontWeight=")
    .replace(/text-anchor=/g, "textAnchor=")
    .replace(/dominant-baseline=/g, "dominantBaseline=")
    .replace(/letter-spacing=/g, "letterSpacing=")
    .replace(/class=/g, "className=");
}

function componentName(item) {
  return item.id.split("-").map(function (part) {
    return part.charAt(0).toUpperCase() + part.slice(1);
  }).join("") + "Mark";
}

function jsxFor(item, tint, size, stroke) {
  var solid = !!item.f;
  var attrs = 'viewBox="0 0 24 24" width={size} height={size} ' +
    'fill="' + (solid || isGlyph(item) ? tint : "none") + '" stroke="' + (solid || isGlyph(item) ? "none" : tint) + '"' +
    (solid || isGlyph(item) ? "" : ' strokeWidth="' + stroke + '" strokeLinecap="round" strokeLinejoin="round"') +
    ' aria-hidden="true" {...props}';
  return "export default function " + componentName(item) + "({ size = " + size + ", ...props }) {\n" +
    "  return (\n" +
    "    <svg " + attrs + ">\n" +
    "      " + toJsx(innerFor(item, tint)) + "\n" +
    "    </svg>\n" +
    "  );\n" +
    "}";
}

function cssFor(item, tint, size, stroke) {
  var svg = svgFor(item, tint, size, stroke);
  var uri = encodeURIComponent(svg).replace(/'/g, "%27").replace(/"/g, "%22");
  return ".symbol {\n" +
    "  display: inline-block;\n" +
    "  width: " + size + "px;\n" +
    "  height: " + size + "px;\n" +
    "  background: url(\"data:image/svg+xml," + uri + "\") center / contain no-repeat;\n" +
    "}";
}

function codeFor(item, format) {
  var tint = tintValue();
  if (format === "glyph") {
    if (isGlyph(item)) return item.g;
    return svgFor(item, tint, state.size, state.stroke);
  }
  if (format === "jsx") return jsxFor(item, tint, state.size, state.stroke);
  if (format === "css") return cssFor(item, tint, state.size, state.stroke);
  return svgFor(item, tint, state.size, state.stroke);
}

/* ---------------- copy ---------------- */
function writeClipboard(text, done) {
  function fallback() {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    ta.style.top = "0";
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand("copy"); } catch (e) { ok = false; }
    document.body.removeChild(ta);
    if (ok) done();
    else toast("Copy blocked. Open the preview code and select it instead.");
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done, fallback);
  } else fallback();
}

function copyItem(item, format, sourceTile) {
  var fmt = format || state.format;
  var glyph = isGlyph(item);
  var text = codeFor(item, fmt);
  var label = FORMAT_LABEL[fmt];
  var message = fmt === "svg" ? "SVG for " + item.n + " copied"
    : fmt === "jsx" ? "React component for " + item.n + " copied"
    : fmt === "css" ? "CSS data URI for " + item.n + " copied"
    : glyph ? item.n + " copied, the character itself"
    : item.n + " has no character, so its SVG was copied";
  if (fmt === "glyph" && glyph) text = item.g;
  writeClipboard(text, function () { toast(message); });
  state.sel = item.id;
  paintDetail();
  if (sourceTile) {
    sourceTile.classList.add("is-copied");
    setTimeout(function () { sourceTile.classList.remove("is-copied"); }, 1100);
  }
}

/* ---------------- filtering ---------------- */
function filtered() {
  var term = state.term.trim().toLowerCase();
  return SYMBOLS.filter(function (s) {
    if (state.cat !== "all" && s.cat !== state.cat) return false;
    if (!term) return true;
    var hay = (s.n + " " + s.tags + " " + s.id + " " + (s.g || "") + " " + catOf(s.cat).name).toLowerCase();
    return hay.indexOf(term) !== -1;
  });
}

/* ---------------- render ---------------- */
function tileSize() {
  return Math.max(16, Math.min(64, Math.round(state.size * 0.78)));
}

function tileMarkup(item) {
  return '<button type="button" class="sym-tile" data-id="' + item.id + '" aria-label="Copy ' + esc(item.n) + ' as ' + FORMAT_LABEL[state.format] + '">' +
    '<span class="sym-art">' + svgFor(item, tintValue(), tileSize(), state.stroke) + "</span>" +
    '<span class="sym-name">' + esc(item.n) + "</span>" +
    '<span class="sym-meta">' + esc(catOf(item.cat).short) + (isGlyph(item) ? " · " + esc(item.g) : "") + "</span>" +
    '<span class="sym-copied" aria-hidden="true">Copied</span>' +
    "</button>";
}

function paintPills() {
  var terms = state.term.trim().toLowerCase();
  var html = "";
  SYM_CATS.forEach(function (c) {
    var n = 0;
    SYMBOLS.forEach(function (s) {
      if (c.id !== "all" && s.cat !== c.id) return;
      if (terms && (s.n + " " + s.tags + " " + s.id + " " + (s.g || "")).toLowerCase().indexOf(terms) === -1) return;
      n++;
    });
    html += '<button type="button" class="sym-pill' + (state.cat === c.id ? " on" : "") + '" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' +
      esc(c.name) + '<i>' + n + "</i></button>";
  });
  pillsEl.innerHTML = html;
}

function paintFormats() {
  document.querySelectorAll("[data-format]").forEach(function (b) {
    var on = b.getAttribute("data-format") === state.format;
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", on ? "true" : "false");
  });
}

function paintGrid() {
  var list = filtered();
  countEl.textContent = list.length + (list.length === 1 ? " mark" : " marks");
  if (state.sel && !BY_ID[state.sel]) state.sel = null;
  if (!state.sel && list.length) state.sel = list[0].id;
  gridEl.innerHTML = list.map(tileMarkup).join("");
  emptyEl.hidden = list.length !== 0;
  if (!list.length) {
    emptyEl.textContent = "";
    var p = document.createElement("p");
    p.textContent = "No mark matches “" + state.term + "” in this category.";
    emptyEl.appendChild(p);
    var b = document.createElement("button");
    b.type = "button";
    b.className = "sym-btn";
    b.textContent = "Clear the search";
    b.addEventListener("click", function () {
      state.term = "";
      state.cat = "all";
      searchEl.value = "";
      paintAll();
    });
    emptyEl.appendChild(b);
  }
}

function paintDetail() {
  var item = state.sel ? BY_ID[state.sel] : filtered()[0];
  if (!item) { detailEl.innerHTML = ""; return; }
  var tint = tintValue();
  var glyphNote = isGlyph(item)
    ? '<span class="sym-detail-chip">' + esc(item.g) + "</span> U+" + glyphHex(item) +
      ' · <code>&amp;#x' + glyphHex(item).toLowerCase() + ";</code> · <code>content:\"\\" + glyphHex(item).toLowerCase() + '"</code>'
    : "Drawn mark · 24 × 24 grid";
  var code = codeFor(item, state.format);
  var trimmed = code.length > 260 ? code.slice(0, 260) + " …" : code;
  detailEl.innerHTML =
    '<div class="sym-detail-art"><div class="sym-detail-stage">' + svgFor(item, tint, state.size, state.stroke) + "</div>" +
      "<span>" + state.size + " px · " + esc(FORMAT_LABEL[state.format]) + "</span></div>" +
    '<div class="sym-detail-info">' +
      '<p class="sym-detail-cat">' + esc(catOf(item.cat).name) + "</p>" +
      "<h2>" + esc(item.n) + "</h2>" +
      '<p class="sym-detail-id">' + glyphNote + "</p>" +
      '<pre class="sym-code"><code>' + esc(trimmed) + "</code></pre>" +
      '<div class="sym-detail-actions">' +
        '<button type="button" class="sym-btn primary" data-copy="1">Copy ' + esc(FORMAT_LABEL[state.format]) + "</button>" +
        '<span class="sym-detail-id code">' + esc(item.id) + "</span>" +
      "</div>" +
    "</div>";
}

function paintControls() {
  strokeEl.value = String(state.stroke);
  strokeValEl.textContent = String(state.stroke);
  sizeEl.value = String(state.size);
  sizeValEl.textContent = state.size + "px";
  tintEl.value = tintValue();
  document.querySelectorAll("#symSwatches .sym-sw").forEach(function (b) {
    b.classList.toggle("on", b.getAttribute("data-tint") === state.tint);
  });
}

function paintAll() {
  paintControls();
  paintFormats();
  paintPills();
  paintGrid();
  paintDetail();
}

/* repaint only the marks that changed with a control, not the grid */
var artFrame = null;
function paintArt() {
  if (artFrame) return;
  artFrame = requestAnimationFrame(function () {
    artFrame = null;
    var tint = tintValue();
    var ts = tileSize();
    gridEl.querySelectorAll(".sym-tile").forEach(function (tile) {
      var item = BY_ID[tile.getAttribute("data-id")];
      var art = tile.querySelector(".sym-art");
      if (item && art) art.innerHTML = svgFor(item, tint, ts, state.stroke);
    });
    paintControls();
    paintDetail();
  });
}

/* ---------------- swatches ---------------- */
function buildHeroArt() {
  var host = document.getElementById("symHeroArt");
  if (!host) return;
  var picks = ["geo-rings", "sky-spark8", "ar-up-right", "ui-layers", "ed-asterism", "bd-sealstar", "sky-orbit", "ui-sparkle"];
  host.innerHTML = picks.map(function (id) {
    var item = BY_ID[id];
    return item ? "<i>" + svgFor(item, "currentColor", 46, 1.4) + "</i>" : "";
  }).join("");
}

function buildSwatches() {
  var list = [
    { v: "auto", n: "Theme ink" },
    { v: "accent", n: "Page accent" },
    { v: "#17191f", n: "Ink" },
    { v: "#1d4ed8", n: "Cobalt" },
    { v: "#0f766e", n: "Teal" },
    { v: "#be123c", n: "Raspberry" },
    { v: "#b45309", n: "Amber" },
    { v: "#6d28d9", n: "Violet" }
  ];
  swatchesEl.innerHTML = list.map(function (s) {
    var style = s.v === "auto" ? "background:conic-gradient(from 210deg,#17191f,#4b5563,#e5e7eb,#17191f)"
      : s.v === "accent" ? "background:var(--sym-accent,var(--accent))"
      : "background:" + s.v;
    return '<button type="button" class="sym-sw" data-tint="' + s.v + '" style="' + style + '" title="' + s.n + '" aria-label="Tint: ' + s.n + '"></button>';
  }).join("");
}

/* ---------------- events ---------------- */
function bind() {
  if (!section) return;
  buildSwatches();

  gridEl.addEventListener("click", function (e) {
    var tile = e.target.closest(".sym-tile");
    if (!tile) return;
    var item = BY_ID[tile.getAttribute("data-id")];
    if (item) copyItem(item, state.format, tile);
  });

  pillSelect();
  function pillSelect() {
    pillsEl.addEventListener("click", function (e) {
      var b = e.target.closest(".sym-pill");
      if (!b) return;
      state.cat = b.getAttribute("data-cat");
      state.sel = null;
      paintAll();
      scrollEl.scrollTop = Math.min(scrollEl.scrollTop, 260);
    });
  }

  searchEl.addEventListener("input", function () {
    state.term = searchEl.value;
    state.sel = null;
    paintPills();
    paintGrid();
    paintDetail();
  });

  [formatsEl, detailEl].forEach(function (host) {
    host.addEventListener("click", function (e) {
      var f = e.target.closest("[data-format]");
      if (f) {
        state.format = f.getAttribute("data-format");
        paintFormats();
        paintDetail();
        return;
      }
      if (e.target.closest("[data-copy]")) {
        var item = state.sel ? BY_ID[state.sel] : filtered()[0];
        if (item) copyItem(item, state.format, null);
      }
    });
  });

  strokeEl.addEventListener("input", function () {
    state.stroke = parseFloat(strokeEl.value);
    paintArt();
  });
  sizeEl.addEventListener("input", function () {
    state.size = parseInt(sizeEl.value, 10);
    paintArt();
  });
  tintEl.addEventListener("input", function () {
    state.tint = tintEl.value;
    paintArt();
  });
  swatchesEl.addEventListener("click", function (e) {
    var b = e.target.closest(".sym-sw");
    if (!b) return;
    state.tint = b.getAttribute("data-tint");
    paintArt();
  });

  /* one theme now; repaint if a future surface ever announces itself */
  window.addEventListener("themechange", paintArt);

  document.addEventListener("keydown", function (e) {
    if (!isOpen()) return;
    if (e.key === "Escape") {
      if (state.term) {
        state.term = "";
        searchEl.value = "";
        paintAll();
      } else {
        location.hash = "shelf";
      }
      return;
    }
    if ((e.key === "/" || e.key === "k") && document.activeElement !== searchEl) {
      if (e.key === "k" && !(e.metaKey || e.ctrlKey)) return;
      e.preventDefault();
      searchEl.focus();
    }
  });
}

/* ---------------- open / close ---------------- */
export function isOpen() {
  return !!section && !section.hidden;
}

export function open() {
  if (!section) return;
  section.hidden = false;
  document.body.classList.add("sym-open");
  if (typeof state.sel === "string" && !BY_ID[state.sel]) state.sel = null;
  paintAll();
  requestAnimationFrame(function () { if (scrollEl) scrollEl.scrollTop = 0; });
}

export function close() {
  if (!section) return;
  section.hidden = true;
  document.body.classList.remove("sym-open");
}

export function symbolCount() { return SYMBOLS.length; }

export function initSymbols() {
  if (!section) return;
  buildHeroArt();
  bind();
  document.getElementById("symBack").addEventListener("click", function () {
    location.hash = "shelf";
  });
  document.getElementById("symClose").addEventListener("click", function () {
    location.hash = "shelf";
  });
  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest('a[href="#symbols"]');
    if (!a || isOpen()) return;
    if (location.hash === "#symbols") {
      e.preventDefault();
      open();
    }
  });
  document.getElementById("symNewWin").addEventListener("click", function () {
    var url = location.href.split("#")[0] + "#symbols";
    var w = null;
    try { w = window.open(url, "_blank", "noopener"); } catch (e) { w = null; }
    if (!w) toast("Pop-up blocked. The address is " + url);
  });
  paintAll();
}
