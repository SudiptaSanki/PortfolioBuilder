/* ============================================================
   LIVE TOKENS — colour maths, CSS variable resolution and the
   radius / motion / glow / blur tuning that rewrites exported CSS.
   Only setPaletteVars() touches the DOM.
   ============================================================ */


var TIME_RE = /([0-9]*\.?[0-9]+)(ms|s)\b/g;

export function hx2rgb(h) {
  h = h.replace("#", "");
  if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}

export function rgb2hx(r, g, b) {
  return "#" + [r, g, b].map(function (x) {
    var s = Math.max(0, Math.min(255, Math.round(x))).toString(16);
    return s.length === 1 ? "0" + s : s;
  }).join("");
}

export function blend(hex, target, amt) {
  var a = hx2rgb(hex), b = hx2rgb(target);
  return rgb2hx(a[0] + (b[0] - a[0]) * amt, a[1] + (b[1] - a[1]) * amt, a[2] + (b[2] - a[2]) * amt);
}

export function luma(hex) {
  var c = hx2rgb(hex);
  return (0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]) / 255;
}

export function clamp01(n) { return Math.max(0, Math.min(1, n)); }

export function glowRgba(hex, pct) {
  var g = Math.max(0, Math.min(100, pct == null ? 70 : pct));
  var alpha = g <= 70 ? (g / 70) * 0.42 : 0.42 + ((g - 70) / 30) * 0.43;
  return "rgba(" + hx2rgb(hex).join(",") + "," + alpha.toFixed(2) + ")";
}

export function paletteFor(hex, glowPct) {
  var a = String(hex || "#1d4ed8").trim().toLowerCase();
  if (/^#[0-9a-f]{3}$/.test(a)) {
    a = "#" + a[1] + a[1] + a[2] + a[2] + a[3] + a[3];
  }
  if (!/^#[0-9a-f]{6}$/.test(a)) a = "#1d4ed8";
  var g = Math.max(0, Math.min(100, glowPct == null ? 70 : glowPct));
  /* Glow intensity scales both the accent glow alpha and the soft tint.
     At the default 70 the values match the house palette exactly. */
  var soft = g <= 70
    ? 0.9 + ((70 - g) / 70) * 0.08
    : 0.9 - ((g - 70) / 30) * 0.22;
  soft = Math.max(0.6, Math.min(0.98, soft));
  return {
    a: a,
    ad: blend(a, "#000000", 0.28),
    as: blend(a, "#ffffff", soft),
    ink: luma(a) > 0.62 ? "#17191f" : "#ffffff",
    glow: g,
    ag: glowRgba(a, g)
  };
}

export function resolveVars(s, pal) {
  if (!s) return "";
  var rgb = hx2rgb(pal.a).join(",");
  return s
    .replace(/var\(--accent-dark\)/g, pal.ad)
    .replace(/var\(--accent-soft\)/g, pal.as)
    .replace(/var\(--accent-glow\)/g, pal.ag)
    .replace(/var\(--accent-ink\)/g, pal.ink)
    .replace(/var\(--accent\)/g, pal.a)
    .replace(/#1d4ed8/gi, pal.a)
    .replace(/#173f9e/gi, pal.ad)
    .replace(/#e6ebfb/gi, pal.as)
    .replace(/rgba\(29,\s*78,\s*216,/gi, "rgba(" + rgb + ",");
}

export function accentify(s) {
  if (!s) return "";
  return s
    .replace(/#1d4ed8/gi, "var(--accent)")
    .replace(/#173f9e/gi, "var(--accent-dark)");
}

export function varsBlock(pal) {
  return ":root{\n  --accent:" + pal.a + ";\n  --accent-dark:" + pal.ad +
    ";\n  --accent-soft:" + pal.as + ";\n  --accent-glow:" + pal.ag +
    ";\n  --accent-ink:" + pal.ink + ";\n}\n/* glow intensity " + pal.glow + "% */";
}

export function setPaletteVars(el, pal) {
  el.style.setProperty("--accent", pal.a);
  el.style.setProperty("--accent-dark", pal.ad);
  el.style.setProperty("--accent-soft", pal.as);
  el.style.setProperty("--accent-glow", pal.ag);
  el.style.setProperty("--accent-ink", pal.ink);
}

export function scaleRadii(css, f) {
  if (!isFinite(f) || f === 1) return css;
  return css.replace(/(border(?:-(?:top|bottom)-(?:left|right))?-radius\s*:\s*)([^;}]+)/gi, function (_, head, val) {
    return head + val.replace(/(-?[0-9]*\.?[0-9]+)(px|rem|em)\b/gi, function (mm, num, unit) {
      var n = parseFloat(num);
      var u = unit.toLowerCase();
      if (!isFinite(n) || n <= 0) return mm;
      if (u === "px") {
        if (n >= 120) {
          return f < 1 ? (Math.round(24 * f * 10) / 10) + "px" : mm;
        }
        return (Math.round(n * f * 10) / 10) + "px";
      }
      if (n >= 10) {
        return f < 1 ? (Math.round(1.5 * f * 100) / 100) + u : mm;
      }
      return (Math.round(n * f * 1000) / 1000) + u;
    });
  });
}

export function scaleTimes(css, f) {
  if (!isFinite(f) || f <= 0 || f === 1) return css;
  /* Higher Motion speed (e.g. 2.00x) shortens duration by 1 / f. */
  var inv = 1 / Math.max(0.05, f);
  return css.replace(/((?:-webkit-|-moz-)?(?:animation|transition)(?:-duration|-delay)?\s*:\s*|--(?:dur|duration|speed)\s*:\s*)([^;}]+)/gi,
    function (_, head, val) {
      return head + val.replace(TIME_RE, function (mm, n, u) {
        var v = parseFloat(n);
        if (!isFinite(v) || v === 0) return mm;
        var scaled = v * inv;
        return u === "s" ? (Math.round(scaled * 1000) / 1000) + "s" : Math.max(1, Math.round(scaled)) + "ms";
      });
    });
}

export function splitTop(str) {
  var out = [], depth = 0, cur = "";
  for (var i = 0; i < str.length; i++) {
    var ch = str[i];
    if (ch === "(") depth++;
    else if (ch === ")") depth--;
    if (ch === "," && depth === 0) { out.push(cur); cur = ""; }
    else cur += ch;
  }
  out.push(cur);
  return out;
}

function tokenizeTopLevel(seg) {
  var parts = [], i = 0, len = seg.length;
  while (i < len) {
    var ch = seg[i];
    if (/\s/.test(ch)) {
      var ws = i;
      while (i < len && /\s/.test(seg[i])) i++;
      parts.push({ type: "ws", text: seg.slice(ws, i) });
    } else {
      var start = i, depth = 0;
      while (i < len && (depth > 0 || !/\s/.test(seg[i]))) {
        if (seg[i] === "(") depth++;
        else if (seg[i] === ")" && depth > 0) depth--;
        i++;
      }
      parts.push({ type: "tok", text: seg.slice(start, i) });
    }
  }
  return parts;
}

function parseShadowLength(tok) {
  var m = /^(-?(?:\d+\.?\d*|\.\d+))(px|rem|em)?$/i.exec(tok);
  if (!m) return null;
  var val = parseFloat(m[1]);
  var unit = m[2] ? m[2].toLowerCase() : "";
  if (!unit && val !== 0) return null;
  return { val: val, unit: unit || "px" };
}

function scaleShadowSeg(seg, f, isBox) {
  var idx = 0;
  return tokenizeTopLevel(seg).map(function (p) {
    if (p.type !== "tok") return p.text;
    var parsed = parseShadowLength(p.text);
    if (!parsed) return p.text;
    var cur = idx++;
    var hit = cur === 2 || (isBox && cur === 3);
    if (!hit || parsed.val === 0) return p.text;
    if (parsed.unit === "px") return (Math.round(parsed.val * f * 10) / 10) + "px";
    return (Math.round(parsed.val * f * 1000) / 1000) + parsed.unit;
  }).join("");
}

export function extractShadowBlur(seg) {
  var idx = 0;
  var parts = tokenizeTopLevel(seg || "");
  for (var i = 0; i < parts.length; i++) {
    if (parts[i].type !== "tok") continue;
    var parsed = parseShadowLength(parts[i].text);
    if (!parsed) continue;
    if (idx === 2) return Math.abs(parsed.val);
    idx++;
  }
  return 0;
}

function replaceBalancedFn(str, fnName, transform) {
  var lower = str.toLowerCase();
  var needle = fnName.toLowerCase() + "(";
  var out = "", pos = 0;
  while (pos < str.length) {
    var at = lower.indexOf(needle, pos);
    if (at === -1) { out += str.slice(pos); break; }
    out += str.slice(pos, at);
    var start = at + needle.length;
    var i = start, depth = 1;
    while (i < str.length && depth > 0) {
      if (str[i] === "(") depth++;
      else if (str[i] === ")") depth--;
      i++;
    }
    if (depth !== 0) { out += str.slice(at); break; }
    var inner = str.slice(start, i - 1);
    out += str.slice(at, start) + transform(inner) + ")";
    pos = i;
  }
  return out;
}

export function scaleShadowBlur(css, f) {
  if (!isFinite(f) || f === 1) return css;
  css = css.replace(/(box-shadow|text-shadow)\s*:\s*([^;}]+)/gi, function (_, prop, val) {
    var isBox = prop.toLowerCase() === "box-shadow";
    var segs = splitTop(val).map(function (seg) {
      return scaleShadowSeg(seg, f, isBox);
    });
    return prop + ":" + segs.join(",");
  });
  /* frosted panes, blurred glows and filter drop-shadows */
  css = css.replace(/((?:-webkit-)?backdrop-filter|filter)\s*:\s*([^;}]+)/gi, function (_, prop, val) {
    var next = val.replace(/blur\(\s*([0-9]*\.?[0-9]+)(px|rem|em)\s*\)/gi, function (mm, n, u) {
      var v = parseFloat(n);
      if (!isFinite(v) || v === 0) return mm;
      var unit = u.toLowerCase();
      return "blur(" + (unit === "px" ? (Math.round(v * f * 10) / 10) : (Math.round(v * f * 1000) / 1000)) + unit + ")";
    });
    next = replaceBalancedFn(next, "drop-shadow", function (inner) {
      return scaleShadowSeg(inner, f, false);
    });
    return prop + ":" + next;
  });
  return css;
}

function scaleColorAlpha(val, mul) {
  var out = val.replace(/\b(rgba|hsla)\(\s*([^,]+,\s*[^,]+,\s*[^,]+,\s*)([0-9]*\.?[0-9]+)(%?)\s*\)/gi,
    function (mm, fn, head, a, pct) {
      var num = parseFloat(a);
      if (!isFinite(num)) return mm;
      if (pct) {
        return fn + "(" + head + Math.max(0, Math.min(100, Math.round(num * mul))) + "%)";
      }
      return fn + "(" + head + Math.max(0, Math.min(1, Math.round(num * mul * 100) / 100)) + ")";
    });
  out = out.replace(/\b(rgb|hsl)\(\s*([^/)]+\/\s*)([0-9]*\.?[0-9]+)(%?)\s*\)/gi,
    function (mm, fn, head, a, pct) {
      var num = parseFloat(a);
      if (!isFinite(num)) return mm;
      if (pct) {
        return fn + "(" + head + Math.max(0, Math.min(100, Math.round(num * mul))) + "%)";
      }
      return fn + "(" + head + Math.max(0, Math.min(1, Math.round(num * mul * 100) / 100)) + ")";
    });
  return out;
}

export function scaleGlowLayers(css, glow) {
  if (glow === 70 || glow == null) return css;
  var mul = glow <= 70 ? glow / 70 : 1 + ((glow - 70) / 30) * 0.85;
  var out = css.replace(/([^{}]+)\{([^{}]*)\}/g, function (m0, sel, body) {
    if (!/filter\s*:\s*[^;}]*blur\(/i.test(body)) return m0;
    var nb = body;
    if (/opacity\s*:/.test(nb)) {
      nb = nb.replace(/opacity\s*:\s*([0-9]*\.?[0-9]+)/, function (_, n) {
        return "opacity:" + Math.max(0, Math.min(1, Math.round(parseFloat(n) * mul * 100) / 100));
      });
    } else {
      nb += ";opacity:" + Math.max(0, Math.min(1, Math.round(mul * 100) / 100));
    }
    return sel + "{" + nb + "}";
  });
  out = out.replace(/(box-shadow|text-shadow)\s*:\s*([^;}]+)/gi, function (_, prop, val) {
    return prop + ":" + scaleColorAlpha(val, mul);
  });
  out = out.replace(/(filter)\s*:\s*([^;}]+)/gi, function (_, prop, val) {
    return prop + ":" + replaceBalancedFn(val, "drop-shadow", function (inner) {
      return scaleColorAlpha(inner, mul);
    });
  });
  return out;
}

export function stripPseudoStateRules(css) {
  return String(css || "").replace(/[^{}@]*:(?:hover|focus|focus-visible|focus-within|active)[^{}]*\{[^{}]*\}/gi, "");
}

export function hasRestingAccent(css) {
  var rest = stripPseudoStateRules(css);
  return /var\(--accent|#1d4ed8|#173f9e|#e6ebfb|rgba\(29,\s*78,\s*216/i.test(rest);
}

export function hasRestingGlow(css) {
  var rest = stripPseudoStateRules(css);
  return /--accent-glow|box-shadow\s*:|text-shadow\s*:|drop-shadow\(|filter\s*:\s*[^;}]*blur\(/i.test(rest);
}

export function firstRootSelector(css) {
  var s = String(css || "");
  var gen = /\.(?:pgs|es)-[a-z0-9_-]+/i.exec(s);
  if (gen) return gen[0];
  var cls = /(?:^|[}\s,])(\.[a-z_][a-z0-9_-]*)/i.exec(s);
  return cls ? cls[1] : null;
}

export function scopeCssToRoot(css, prefix) {
  var s = String(css || "");
  if (!prefix) return s;
  var out = "", i = 0, len = s.length;
  while (i < len) {
    /* preserve comments verbatim */
    if (s[i] === "/" && s[i + 1] === "*") {
      var endC = s.indexOf("*/", i + 2);
      if (endC === -1) { out += s.slice(i); break; }
      out += s.slice(i, endC + 2);
      i = endC + 2;
      continue;
    }
    if (/\s/.test(s[i])) { out += s[i++]; continue; }
    /* find selector / at-rule header up to '{' or ';' */
    var start = i;
    while (i < len && s[i] !== "{" && s[i] !== ";" && s[i] !== "}") i++;
    var head = s.slice(start, i);
    if (i >= len || s[i] !== "{") {
      out += head + (i < len ? s[i++] : "");
      continue;
    }
    /* match balanced block */
    var bStart = i + 1, depth = 1;
    i++;
    while (i < len && depth > 0) {
      if (s[i] === "/" && s[i + 1] === "*") {
        var ec = s.indexOf("*/", i + 2);
        i = ec === -1 ? len : ec + 2;
        continue;
      }
      if (s[i] === "{") depth++;
      else if (s[i] === "}") depth--;
      i++;
    }
    var body = s.slice(bStart, i - 1);
    var trimmed = head.trim();
    if (/^@(?:media|supports|container|layer)\b/i.test(trimmed)) {
      out += head + "{" + scopeCssToRoot(body, prefix) + "}";
    } else if (/^@/.test(trimmed)) {
      out += head + "{" + body + "}";
    } else {
      var scoped = splitTop(head).map(function (sel) {
        var t = sel.trim();
        if (!t) return sel;
        if (/^(?:#pgCanvas|\.pg-canvas|:root|html|body)\b/.test(t)) return sel;
        return prefix + " " + t;
      }).join(",");
      out += scoped + "{" + body + "}";
    }
  }
  return out;
}

export function tuneCss(css, pal, t, opts) {
  opts = opts || {};
  var afterGlow = scaleGlowLayers(css, t.glow);
  var s = resolveVars(afterGlow, pal);
  s = scaleRadii(s, t.rf);
  s = scaleTimes(s, t.spd);
  s = scaleShadowBlur(s, t.blur);
  var rootSel = opts.rootSel || firstRootSelector(css);
  if (rootSel && !opts.hasCanvas) {
    var rest = stripPseudoStateRules(css);
    var restAccent = hasRestingAccent(css);
    var glowChanged = afterGlow !== css || /--accent-glow|--accent-soft/.test(rest);
    if (opts.customColor && !restAccent) {
      var cBlur = Math.round(24 * (t.blur || 1));
      var cSpread = Math.round(-10 * (t.blur || 1));
      s += "\n" + rootSel + "{accent-color:" + pal.a + ";border-color:" + pal.a +
        (t.glow === 0 ? "" : ";box-shadow:0 0 0 1px " + pal.ag + ",0 10px " + cBlur + "px " + cSpread + "px " + pal.ag) + "}";
      s += "\n" + rootSel + " .active," + rootSel + " [aria-current]," + rootSel + " [aria-pressed=\"true\"]," +
        rootSel + " button.active," + rootSel + " a.active{background:" + pal.a + ";color:" + pal.ink + ";border-color:" + pal.a + "}";
    }
    if (t.glow !== 70 && !glowChanged) {
      var hasOwnShadow = /box-shadow\s*:/i.test(rest);
      if (t.glow > 0) {
        var r = Math.round((t.glow / 100) * 26 * (t.blur || 1));
        var sp = Math.round((t.glow / 100) * 3 * (t.blur || 1));
        if (hasOwnShadow) {
          s += "\n" + rootSel + "{filter:drop-shadow(0 0 " + Math.round(r * 0.75) + "px " + pal.ag + ")}";
        } else {
          s += "\n" + rootSel + "{box-shadow:0 0 " + r + "px " + sp + "px " + pal.ag + "}";
        }
      } else {
        s += hasOwnShadow ? "\n" + rootSel + "{filter:none}" : "\n" + rootSel + "{box-shadow:none}";
      }
    }
  }
  return s;
}

var RAD_STEPS = { sm: 2, "": 4, md: 6, lg: 8, xl: 12, "2xl": 16, "3xl": 24 };

export function tuneTailwind(tw, t) {
  if (!tw) return tw;
  var out = tw.replace(/\brounded(-(?:t|r|b|l|tl|tr|br|bl|s|e))?-(full|none|sm|md|lg|xl|2xl|3xl)\b|\brounded(?!-)\b/g, function (mm, side, step) {
    if (step === "none") return mm;
    if (step === "full") {
      if (t.rf >= 1) return mm;
      return "rounded" + (side || "") + "-[" + (Math.round(24 * t.rf * 10) / 10) + "px]";
    }
    var base = step == null ? RAD_STEPS[""] : RAD_STEPS[step];
    if (base == null) return mm;
    var px = Math.round(base * t.rf * 10) / 10;
    return "rounded" + (side || "") + "-[" + px + "px]";
  });
  if (t.spd !== 1 && t.spd > 0) {
    out = out.replace(/\bduration-(\d+)\b/g, function (_, n) {
      return "duration-[" + Math.max(1, Math.round(parseInt(n, 10) / Math.max(0.05, t.spd))) + "ms]";
    });
  }
  /* never leave the original colour in a utility */
  return out;
}
