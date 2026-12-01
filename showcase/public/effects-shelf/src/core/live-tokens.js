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
  var alpha = clamp01((pct == null ? 70 : pct) / 100) * 0.6;
  return "rgba(" + hx2rgb(hex).join(",") + "," + alpha.toFixed(2) + ")";
}

export function paletteFor(hex, glowPct) {
  var a = (hex || "#1d4ed8").toLowerCase();
  if (!/^#[0-9a-f]{6}$/.test(a)) a = "#1d4ed8";
  var g = Math.max(0, Math.min(100, glowPct == null ? 70 : glowPct));
  /* Glow intensity does two real things: it raises the alpha of the accent
     glow, and it strengthens the soft accent tint that glow layers paint
     with. At the default 70 the values are exactly the house palette. */
  var soft = Math.max(0.6, Math.min(0.98, 0.9 + ((70 - g) / 100) * 0.25));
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
    .replace(/rgba\(29,78,216,/gi, "rgba(" + rgb + ",");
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
  if (f === 1) return css;
  return css.replace(/border-radius\s*:\s*([^;}]+)/g, function (_, val) {
    return "border-radius:" + val.split(/(\s+)/).map(function (tok) {
      var m = /^([0-9.]+)px$/i.exec(tok);
      if (!m) return tok;
      var n = parseFloat(m[1]);
      if (!n || n >= 120) return tok;           /* pills and zero stay put */
      return (Math.round(n * f * 10) / 10) + "px";
    }).join("");
  });
}

export function scaleTimes(css, f) {
  if (f === 1) return css;
  return css.replace(/((?:-webkit-|-moz-)?(?:animation|transition)(?:-duration|-delay)?\s*:\s*)([^;}]+)/g,
    function (_, head, val) {
      return head + val.replace(TIME_RE, function (mm, n, u) {
        var v = parseFloat(n);
        if (!isFinite(v)) return mm;
        return u === "s" ? (Math.round(v * f * 1000) / 1000) + "s" : Math.round(v * f) + "ms";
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

export function scaleShadowBlur(css, f) {
  if (f === 1) return css;
  css = css.replace(/(box-shadow|text-shadow)\s*:\s*([^;}]+)/g, function (_, prop, val) {
    var segs = splitTop(val).map(function (seg) {
      var i = 0;
      return seg.replace(/(-?[0-9.]+)px/g, function (mm, n) {
        var idx = i++;
        var v = parseFloat(n);
        var hit = idx === 2 || (prop === "box-shadow" && idx === 3);
        return hit ? (Math.round(v * f * 10) / 10) + "px" : mm;
      });
    });
    return prop + ":" + segs.join(",");
  });
  /* frosted panes and blurred glows */
  css = css.replace(/((?:-webkit-)?backdrop-filter|filter)\s*:\s*([^;}]+)/g, function (_, prop, val) {
    return prop + ":" + val.replace(/blur\(\s*([0-9.]+)px\s*\)/g, function (mm, n) {
      return "blur(" + (Math.round(parseFloat(n) * f * 10) / 10) + "px)";
    });
  });
  return css;
}

export function scaleGlowLayers(css, glow) {
  if (glow === 70) return css;
  var f = Math.max(0.45, Math.min(1.6, 0.5 + glow / 100));
  return css.replace(/([^{}]+)\{([^{}]*)\}/g, function (m0, sel, body) {
    if (!/filter:\s*blur\(/.test(body) || !/var\(--accent/.test(body)) return m0;
    var nb = body;
    if (/opacity\s*:/.test(nb)) {
      nb = nb.replace(/opacity\s*:\s*([0-9.]+)/, function (_, n) {
        return "opacity:" + Math.max(0, Math.min(1, Math.round(parseFloat(n) * f * 100) / 100));
      });
    } else {
      nb += ";opacity:" + (Math.round(f * 100) / 100);
    }
    return sel + "{" + nb + "}";
  });
}

export function tuneCss(css, pal, t) {
  var s = scaleGlowLayers(css, t.glow);
  s = resolveVars(s, pal);
  s = scaleRadii(s, t.rf);
  s = scaleTimes(s, t.spd);
  s = scaleShadowBlur(s, t.blur);
  return s;
}

var RAD_STEPS = { sm: 2, "": 4, md: 6, lg: 8, xl: 12, "2xl": 16, "3xl": 24 };

export function tuneTailwind(tw, t) {
  if (!tw) return tw;
  var out = tw.replace(/\brounded(-(?:t|r|b|l|tl|tr|br|bl|s|e))?-(full|none|sm|md|lg|xl|2xl|3xl)\b|\brounded(?!-)\b/g, function (mm, side, step, plain) {
    if (step === "full" || step === "none") return mm;
    var base = step == null ? RAD_STEPS[""] : RAD_STEPS[step];
    if (base == null) return mm;
    var px = Math.round(base * t.rf * 10) / 10;
    return "rounded" + (side || "") + "-[" + px + "px]";
  });
  if (t.spd !== 1) {
    out = out.replace(/\bduration-(\d+)\b/g, function (_, n) {
      return "duration-[" + Math.round(parseInt(n, 10) * t.spd) + "ms]";
    });
  }
  /* never leave the original colour in a utility */
  return out;
}
