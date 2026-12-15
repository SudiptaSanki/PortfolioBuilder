import { ALL as ITEMS, BY_ID as BYID, content, scopeRule, variantFor, defaultColor } from "../core/engine.js";
import { LAB_PALETTES } from "./palettes.js";
import { accentify, paletteFor, resolveVars, tuneCss } from "../core/live-tokens.js";
import { toJsx, toJsxTs } from "../exporters/html.js";
import { toast } from "../core/ui.js";
import { wireCurated } from "../playground/wire-demo.js";


/* HTML-escape for text the composer interpolates into the page. */
export function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
  });
}

/* ============================================================
   COMPOSER — the Page Lab's page builder. It takes the seven slot
   choices plus a palette and returns one self-contained HTML
   document: tokens, shell, component CSS and the wiring script.
   ============================================================ */

/* ---------------- colour maths ---------------- */
function rgbOf(h) {
  h = String(h || "").replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return [parseInt(h.slice(0, 2), 16) || 0, parseInt(h.slice(2, 4), 16) || 0, parseInt(h.slice(4, 6), 16) || 0];
}
function hexOf(r) {
  return "#" + r.map(function (v) {
    var s = Math.max(0, Math.min(255, Math.round(v))).toString(16);
    return s.length === 1 ? "0" + s : s;
  }).join("");
}
function mix(a, b, t) {
  var A = rgbOf(a), B = rgbOf(b);
  return hexOf([A[0] + (B[0] - A[0]) * t, A[1] + (B[1] - A[1]) * t, A[2] + (B[2] - A[2]) * t]);
}
export function luma(h) {
  var c = rgbOf(h).map(function (v) {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}
function contrast(a, b) {
  var l1 = luma(a), l2 = luma(b);
  if (l2 > l1) { var t = l1; l1 = l2; l2 = t; }
  return (l1 + 0.05) / (l2 + 0.05);
}
function toward(fg, bg, target) {
  var dir = luma(bg) > 0.4 ? "#000000" : "#ffffff";
  var out = fg;
  for (var i = 0; i < 24 && contrast(out, bg) < target; i++) out = mix(out, dir, 0.14);
  return out;
}
function rgba(h, a) {
  var c = rgbOf(h);
  return "rgba(" + c[0] + "," + c[1] + "," + c[2] + "," + a + ")";
}

/* ---------------- palette tokens ---------------- */
export function tokens(p) {
  var bg = p.bg, surface = p.surface, accent = p.accent;
  var light = luma(bg) > 0.45;
  var text = toward(light ? "#141619" : "#f5f6f4", bg, 8.4);
  /* muted is tuned to the page surface first (4.7:1 floor); a piece that
     paints an inverted block keeps its own ink, so its small print is the
     one place this single token can read thin. */
  var muted = toward(mix(text, bg, 0.42), bg, 4.7);
  var line = light ? mix(surface, text, 0.13) : mix(surface, text, 0.18);
  var accentInk = contrast(accent, "#ffffff") >= contrast(accent, "#111111") ? "#ffffff" : "#111111";
  return {
    bg: bg, surface: surface,
    surface2: mix(surface, text, light ? 0.05 : 0.07),
    text: text, muted: muted, line: line,
    accent: accent,
    accentDark: mix(accent, light ? "#000000" : "#ffffff", 0.18),
    accentSoft: mix(accent, surface, 0.86),
    accentGlow: rgba(accent, 0.34),
    accentInk: accentInk,
    mode: light ? "light" : "dark"
  };
}

export var PALS = LAB_PALETTES.map(function (r, i) {
  var p = {
    i: i, name: r[0], mode: r[1], tone: r[2], bg: r[3], surface: r[4], accent: r[5],
    trad: r[6] || "Core UI", note: r[7] || "", custom: false
  };
  p.tk = tokens(p);
  return p;
});
export var TONES = [];
PALS.forEach(function (p) { if (TONES.indexOf(p.tone) === -1) TONES.push(p.tone); });
export var TRADITIONS = [];
PALS.forEach(function (p) { if (TRADITIONS.indexOf(p.trad) === -1) TRADITIONS.push(p.trad); });

/* ---------------- slots ---------------- */
export var SLOTS = [
  { key: "nav", label: "Navigation bar", cats: ["Nav bars"] },
  { key: "hero", label: "Hero & text animation", cats: ["Text Effects & Animations", "Page pieces"] },
  { key: "cursor", label: "Cursor / background", cats: ["Cursor & Trails", "Canvas & Shaders", "Backgrounds & Meshes"] },
  { key: "buttons", label: "Buttons & CTA", cats: ["Buttons", "Hover effects"] },
  { key: "cards", label: "Feature cards / How it works", cats: ["Card effects", "Glow & Shades", "3D & Perspective", "Timelines & How It Works", "Bento & Pricing", "Scroll & Parallax"] },
  { key: "proof", label: "Customer social proof", cats: ["Customer Designs"] },
  { key: "footer", label: "Bottom bar / footer", cats: ["Bottom bars", "Page pieces", "Nav bars"] }
];
export var SLOT = {};
SLOTS.forEach(function (s) { SLOT[s.key] = s; });

/* Phone-framed pieces are whole mobile mockups, so they stay out of a
   desktop page composition; everything else in the slot's categories is fair. */
export function candidates(key) {
  var cats = SLOT[key].cats;
  return ITEMS.filter(function (m) { return cats.indexOf(m.cat) !== -1 && !m.frame; });
}
export var DEFAULT_IDS = {
  nav: "nav-split-01", hero: "tx-split-01", cursor: "cur-comet-01", buttons: "btn-slab-01",
  cards: "card-lift-01", proof: "cs-quote-01", footer: "pg-footer-01"
};
export function defaultFor(key) {
  if (DEFAULT_IDS[key] && BYID[DEFAULT_IDS[key]]) return DEFAULT_IDS[key];
  var c = candidates(key);
  return c.length ? c[0].id : null;
}

export var TEXT_DEFAULT = {
  head: "Design that ships itself",
  sub: "Seven real pieces from the Effects Shelf, composed into one page and themed from a single 60-30-10 palette.",
  eyebrow: "Page Lab demo"
};

function fresh() {
  var slots = {};
  SLOTS.forEach(function (s) { slots[s.key] = { on: true, id: defaultFor(s.key) }; });
  return {
    order: ["nav", "hero", "cursor", "buttons", "cards", "proof", "footer"],
    slots: slots,
    text: { head: TEXT_DEFAULT.head, sub: TEXT_DEFAULT.sub, eyebrow: TEXT_DEFAULT.eyebrow },
    pal: 0,
    mode: "all", tone: "all", q: "",
    device: "desktop", panel: "sections", flavour: "Complete HTML"
  };
}

var S = fresh();

function restore() {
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
    S = base;
  } catch (e) {}
}
function save() {
  try { localStorage.setItem("effects-shelf-lab-v2", JSON.stringify(S)); } catch (e) {}
}

/* ---------------- piece extraction ---------------- */
export function pieceOf(m, cls, opts) {
  opts = opts || {};
  if (m.kind === "gen") {
    var v = variantFor(m.f, m.vi);
    v.c = cls;
    if (opts.bare) v.bare = true;
    if (opts.text != null) v.text = opts.text;
    return {
      html: m.f.html(v),
      css: scopeRule(v) + "\n" + m.f.css(v),
      js: m.f.wire ? m.f.wire(v) : null,
      tw: m.f.tw ? m.f.tw(v) : null,
      curated: null
    };
  }
  return {
    html: m.data.html,
    css: accentify(m.data.css),
    js: null,
    tw: null,
    curated: m.js ? m.id : null
  };
}

/* Pieces are written in the shelf's warm neutrals. Inside the Lab those
   neutrals become the palette's own tokens, so any piece works on any of
   the 128 palettes; accents already ride on var(--accent). */
var THEME_MAP = {
  "#fffdf6": "var(--lab-surface)",
  "#ffffff": "var(--lab-surface)",
  "#fbf5e6": "var(--lab-surface-2)",
  "#f6eeda": "var(--lab-bg)",
  "#f1e7cb": "var(--lab-bg)",
  "#efe3c6": "var(--lab-line)",
  "#efe3c4": "var(--lab-bg)",
  "#e9dcbe": "var(--lab-bg)",
  "#f0e6cd": "var(--lab-bg)",
  "#e8dcc3": "var(--lab-line)",
  "#e7dbc0": "var(--lab-line)",
  "#d5c69e": "var(--lab-line)",
  "#e7dab6": "var(--lab-line)",
  "#f2e9d4": "var(--lab-line)",
  "#c2b69a": "var(--lab-line)",
  "#17191f": "var(--lab-text)",
  "#6b6355": "var(--lab-muted)",
  "#a99c83": "var(--lab-muted)",
  "#474136": "var(--lab-muted)",
  "#5d5648": "var(--lab-muted)",
  "#332e25": "var(--lab-muted)",
  "#43402f": "var(--lab-muted)",
  "#8a8272": "var(--lab-muted)",
  "#a2988a": "var(--lab-muted)",
  "#4a4438": "var(--lab-muted)",
  "#8d8170": "var(--lab-muted)",
  "#b3a68c": "var(--lab-muted)",
  "#8a7d64": "var(--lab-muted)",
  "#96a3ba": "var(--lab-muted)",
  "#e0d3b4": "var(--lab-line)",
  "#e5d8b8": "var(--lab-line)",
  "#d9c9a4": "var(--lab-line)",
  "#d8cbae": "var(--lab-line)",
  "#d7c6a1": "var(--lab-line)",
  "#fbf6e9": "var(--lab-surface-2)",
  "#efe6d0": "var(--lab-surface-2)",
  "#f1e8d2": "var(--lab-surface-2)",
  "#f4ecd9": "var(--lab-surface-2)",
  "#f4ead4": "var(--lab-surface-2)",
  "#e6ebfb": "var(--lab-accent-soft)",
  "#cfe0ff": "var(--lab-accent-soft)",
  "#f4f7ff": "var(--lab-accent-soft)"
};
export function themeCss(css) {
  return String(css || "").replace(/#[0-9a-fA-F]{6}\b/g, function (h) {
    var k = h.toLowerCase();
    return THEME_MAP[k] || h;
  });
}

/* ---------------- the composed page ---------------- */
export var BASE_CSS = [
  "*,*::before,*::after{box-sizing:border-box}",
  "html{scroll-behavior:smooth;-webkit-text-size-adjust:100%;scrollbar-width:thin;scrollbar-color:var(--lab-line) transparent}",
  "::-webkit-scrollbar{width:10px;height:10px}",
  "::-webkit-scrollbar-thumb{background:var(--lab-line);border-radius:6px}",
  "::-webkit-scrollbar-track{background:transparent}",
  "body{margin:0;background:var(--lab-bg);color:var(--lab-text);font-family:\"Inter\",system-ui,-apple-system,Segoe UI,sans-serif;",
  "font-size:16px;line-height:1.6;-webkit-font-smoothing:antialiased;overflow-x:hidden}",
  "a{color:var(--lab-accent);text-underline-offset:3px}",
  "::selection{background:var(--lab-accent);color:var(--lab-accent-ink)}",
  "img{max-width:100%}",
  ".lp-wrap{max-width:1080px;margin:0 auto;position:relative;z-index:2}",
  ".lp-nav{position:relative;z-index:30;padding:16px 24px;background:var(--lab-surface);border-bottom:1px solid var(--lab-line);display:flex;justify-content:center}",
  ".lp-nav>.lp-slot{width:100%;max-width:1120px;display:flex;justify-content:center}",
  ".lp-sec{position:relative;padding:clamp(38px,6.5vw,80px) 24px;overflow:hidden}",
  ".lp-sec--surface{background:var(--lab-surface);border-top:1px solid var(--lab-line);border-bottom:1px solid var(--lab-line)}",
  ".lp-hero{padding-top:clamp(46px,8vw,104px);padding-bottom:clamp(46px,8vw,104px)}",
  ".lp-hero::before{content:\"\";position:absolute;left:50%;top:-40%;width:min(1200px,140%);height:120%;transform:translateX(-50%);",
  "background:radial-gradient(ellipse at 50% 40%,var(--lab-accent-soft),transparent 66%);opacity:.8;pointer-events:none;z-index:0}",
  ".lp-eyebrow{display:inline-flex;align-items:center;gap:7px;font-size:11px;font-weight:700;letter-spacing:.16em;",
  "text-transform:uppercase;color:var(--lab-accent);margin:0 0 16px}",
  ".lp-eyebrow::before{content:\"\";width:22px;height:1.5px;background:var(--lab-accent);display:inline-block}",
  ".lp-h1{margin:0 0 20px;font-size:clamp(34px,5.4vw,64px);line-height:1.04;letter-spacing:-.04em;font-weight:800}",
  ".lp-sub{margin:0;max-width:56ch;font-size:17px;line-height:1.6;color:var(--lab-muted)}",
  ".lp-hero-more{display:inline-flex;align-items:center;gap:7px;margin-top:24px;font-size:14px;font-weight:600;color:var(--lab-accent);",
  "text-decoration:none;border-bottom:1px solid var(--lab-accent-glow);padding-bottom:2px}",
  ".lp-h2{margin:0 0 26px;font-size:clamp(24px,3vw,34px);line-height:1.15;letter-spacing:-.03em;font-weight:700}",
  ".lp-h2 em{font-style:normal;color:var(--lab-accent)}",
  ".lp-cards{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:20px;align-items:start}",
  ".lp-how{display:flex;justify-content:center}",
  ".lp-how .lp-slot{width:100%;max-width:760px}",
  ".lp-cards>*{min-width:0}",
  ".lp-cards .lp-slot{width:100%}",
  ".lp-cards>* *{max-width:100%}",
  ".lp-proof{display:flex;justify-content:center}",
  ".lp-band-in{display:flex;align-items:center;justify-content:space-between;gap:26px;flex-wrap:wrap}",
  ".lp-band-in .lp-slot{display:flex;gap:12px;flex-wrap:wrap;align-items:center}",
  ".lp-foot{padding:30px 24px;background:var(--lab-surface);border-top:1px solid var(--lab-line)}",
  ".lp-foot .lp-slot{display:flex;justify-content:center;max-width:1080px;margin:0 auto}",
  ".lp-hero-piece .lp-slot{display:flex;justify-content:flex-start}",
  ".lp-cursor{position:fixed;inset:0;z-index:40;pointer-events:none;overflow:hidden}",
  ".lp-cursor>*, .lp-cursor>*>*{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;",
  "max-width:none!important;max-height:none!important;border:0!important;border-radius:0!important;",
  "background:transparent!important;box-shadow:none!important;padding:0!important;margin:0!important;pointer-events:none!important}",
  ".lp-cursor canvas{width:100%!important;height:100%!important;display:block}",
  ".lp-cursor *{pointer-events:none!important}",
  ".lp-cursor [class*=\"-hint\"],.lp-cursor [class*=\"-tag\"]{display:none!important}",
  ".lp-slot{position:relative}",
  "@media (max-width:900px){",
  ".lp-cards{grid-template-columns:1fr}",
  ".lp-sec{padding-left:20px;padding-right:20px}",
  ".lp-band-in{flex-direction:column;align-items:flex-start}",
  "}"
].join("\n");

/* Written split so a host that rewrites the closing document tags
   (CodeSandbox injects a watermark before the closing body tag) cannot
   land inside this string and break the script. */
export var CLOSE = "\n</bo" + "dy>\n</ht" + "ml>\n";

export function tokenCss(tk, pal) {
  return ":root{\n" +
    "  color-scheme:" + (pal.mode === "dark" ? "dark" : "light") + ";\n" +
    "  /* ---- the 60 · 30 · 10 ratio ---- */\n" +
    "  /* 60% — primary surface: the page canvas */\n" +
    "  --lab-bg:" + tk.bg + ";\n" +
    "  /* 30% — secondary surface: cards, nav, footer, bands, borders */\n" +
    "  --lab-surface:" + tk.surface + ";\n" +
    "  --lab-surface-2:" + tk.surface2 + ";\n" +
    "  /* 10% — accent / brand: CTAs, highlights, glows, active states */\n" +
    "  --lab-accent:" + tk.accent + ";\n" +
    "  --lab-accent-dark:" + tk.accentDark + ";\n" +
    "  --lab-accent-soft:" + tk.accentSoft + ";\n" +
    "  --lab-accent-glow:" + tk.accentGlow + ";\n" +
    "  --lab-accent-ink:" + tk.accentInk + ";\n" +
    "  /* readable type on those surfaces */\n" +
    "  --lab-text:" + tk.text + ";\n" +
    "  --lab-muted:" + tk.muted + ";\n" +
    "  --lab-line:" + tk.line + ";\n" +
    "  /* the accent family every shelf component reads */\n" +
    "  --accent:" + tk.accent + ";\n" +
    "  --accent-dark:" + tk.accentDark + ";\n" +
    "  --accent-soft:" + tk.accentSoft + ";\n" +
    "  --accent-glow:" + tk.accentGlow + ";\n" +
    "  --accent-ink:" + tk.accentInk + ";\n" +
    "}\n/* palette: " + pal.name + " — " + pal.mode + " — " + pal.tone + " */";
}

export function build(S) {
  var pal = PALS[S.pal] || PALS[0];
  var tk = pal.tk;
  var body = [], css = [], parts = [], seq = 0, hasCursor = false;

  S.order.forEach(function (key) {
    var st = S.slots[key];
    if (!st || !st.on) return;
    var m = BYID[st.id];
    if (!m) return;
    seq++;
    var rootCls = "lp-s" + seq;
    var inner = "lb" + seq + "-" + (m.kind === "gen" ? m.f.slug : m.id);
    var isText = m.cat === "Text Effects & Animations";
    var p = pieceOf(m, inner, {
      bare: key === "hero" && isText,
      text: key === "hero" && isText ? S.text.head : null
    });
    var open = '<div class="lp-slot ' + rootCls + '">';
    var close = "</div>";

    if (key === "cards") {
      /* A timeline is one wide process block, not a trio: it spans the
         section instead of being tripled into the card grid. */
      if (m.cat === "Timelines & How It Works") {
        css.push("/* " + SLOT[key].label + " — " + m.name + " */\n" + themeCss(p.css));
        if (p.js) parts.push({ sel: "." + rootCls, js: p.js });
        if (p.curated) parts.push({ sel: "." + rootCls, id: p.curated });
        body.push('<section class="lp-sec" id="how"><div class="lp-wrap">' +
          '<span class="lp-eyebrow">How it works</span>' +
          '<h2 class="lp-h2">Three steps, <em>one flow</em></h2>' +
          '<div class="lp-how">' + open + p.html + close + "</div></div></section>");
        return;
      }
      var three = [];
      for (var i = 0; i < 3; i++) {
        var cp = i === 0 ? p : pieceOf(m, inner + "-" + (i + 1));
        css.push("/* " + SLOT[key].label + " " + (i + 1) + " — " + m.name + " */\n" + themeCss(cp.css));
        if (cp.js) parts.push({ sel: ".lp-sd" + i, js: cp.js });
        if (cp.curated) parts.push({ sel: ".lp-sd" + i, id: cp.curated });
        three.push('<div class="lp-slot lp-sd' + i + '">' + cp.html + "</div>");
      }
      body.push('<section class="lp-sec" id="features"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">What it does</span>' +
        '<h2 class="lp-h2">Three things it does <em>well</em></h2>' +
        '<div class="lp-cards">' + three.join("") + "</div></div></section>");
      return;
    }

    css.push("/* " + SLOT[key].label + " — " + m.name + " */\n" + themeCss(p.css));
    if (p.js) parts.push({ sel: "." + rootCls, js: p.js });
    if (p.curated) parts.push({ sel: "." + rootCls, id: p.curated });

    if (key === "nav") {
      body.push('<header class="lp-nav">' + open + p.html + close + "</header>");
    } else if (key === "hero") {
      if (isText) {
        body.push('<section class="lp-sec lp-hero"><div class="lp-wrap">' +
          (S.text.eyebrow ? '<span class="lp-eyebrow">' + esc(S.text.eyebrow) + "</span>" : "") +
          '<div class="lp-h1">' + open + p.html + close + "</div>" +
          (S.text.sub ? '<p class="lp-sub">' + esc(S.text.sub) + "</p>" : "") +
          '<a class="lp-hero-more" href="#features">See what it does <span aria-hidden="true">→</span></a>' +
          "</div></section>");
      } else {
        body.push('<section class="lp-sec lp-hero"><div class="lp-wrap lp-hero-piece">' +
          open + p.html + close + "</div></section>");
      }
    } else if (key === "cursor") {
      hasCursor = true;
      body.push('<div class="lp-cursor">' + open + p.html + close + "</div>");
    } else if (key === "buttons") {
      body.push('<section class="lp-sec lp-band lp-sec--surface" id="start"><div class="lp-wrap lp-band-in">' +
        '<div><span class="lp-eyebrow">Next step</span><h2 class="lp-h2">Ready when <em>you</em> are</h2></div>' +
        open + p.html + close + "</div></section>");
    } else if (key === "proof") {
      body.push('<section class="lp-sec lp-sec--surface" id="proof"><div class="lp-wrap">' +
        '<span class="lp-eyebrow">In their words</span>' +
        '<h2 class="lp-h2">Customers who <em>stayed</em></h2>' +
        '<div class="lp-proof">' + open + p.html + close + "</div></div></section>");
    } else if (key === "footer") {
      body.push('<footer class="lp-foot">' + open + p.html + close + "</footer>");
    }
  });

  var tokenBlock = tokenCss(tk, pal);
  var cssBlock = "/* -- tokens: the 60-30-10 palette -- */\n" + tokenBlock + "\n\n/* -- page shell -- */\n" + BASE_CSS +
    "\n\n/* -- components -- */\n" + css.join("\n\n");
  var jsBlock = buildJs(parts, hasCursor);
  var html = "<!DOCTYPE html>\n<html lang=\"en\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(S.text.head || "My page") + "</title>\n" +
    '<link rel="preconnect" href="https://fonts.googleapis.com">\n' +
    '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n' +
    '<link href="https://fonts.googleapis.com/css2?family=Inter:wght@100..900&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">\n' +
    "<style>\n" + cssBlock + "\n</style>\n</head>\n<body>\n" + body.join("\n") +
    (jsBlock ? "\n<scr" + "ipt>\n" + jsBlock + "\n</scr" + "ipt>" : "") + CLOSE;

  return {
    pal: pal, tk: tk, body: body.join("\n"), css: cssBlock, tokenBlock: tokenBlock,
    js: jsBlock, html: html, parts: parts, hasCursor: hasCursor, seq: seq
  };
}

export function indent(s, n) {
  var pad = new Array((n || 2) + 1).join(" ");
  return String(s || "").split("\n").map(function (l) { return pad + l; }).join("\n");
}

export function buildJs(parts, hasCursor) {
  var out = [];
  parts.forEach(function (p) {
    if (p.id) {
      out.push("try{\n  (" + wireCurated.toString() + ")(" + JSON.stringify(p.id) +
        ", document.querySelector(\"" + p.sel + "\"));\n}catch(e){}");
    } else {
      out.push("document.querySelectorAll(\"" + p.sel + "\").forEach(function(root){\n  try{\n" +
        indent(p.js, 4) + "\n  }catch(e){}\n});");
    }
  });
  if (hasCursor) {
    out.push("(function(){\n" +
      "  var layer = document.querySelector(\".lp-cursor\");\n" +
      "  if(!layer) return;\n" +
      "  var targets = [layer].concat([].slice.call(layer.querySelectorAll(\"*\")));\n" +
      "  var raf = 0, mx = 0, my = 0;\n" +
      "  function fire(){\n" +
      "    raf = 0;\n" +
      "    targets.forEach(function(t){\n" +
      "      t.dispatchEvent(new MouseEvent(\"mousemove\", {clientX: mx, clientY: my, bubbles: false}));\n" +
      "    });\n" +
      "  }\n" +
      "  document.addEventListener(\"mousemove\", function(e){\n" +
      "    mx = e.clientX; my = e.clientY;\n" +
      "    if(!raf) raf = requestAnimationFrame(fire);\n" +
      "  }, {passive: true});\n" +
      "  document.addEventListener(\"mouseleave\", function(){\n" +
      "    targets.forEach(function(t){ t.dispatchEvent(new MouseEvent(\"mouseleave\", {bubbles: false})); });\n" +
      "  });\n" +
      "})();");
  }
  return out.join("\n\n");
}

