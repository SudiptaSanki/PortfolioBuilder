"""Lumen Atelier — build a self-hosted fonts.css (WOFF2 as data URIs).

Pulls the latin subset of each family from Google Fonts, dedupes shared
variable-font files, and writes @font-face rules so the static CodeSandbox
deploy stays text-only with zero Google Fonts CDN requests at runtime.

    Bodoni Moda  (OFL 1.1) — high-contrast didone wordmark and edition titles
    Manrope      (OFL 1.1) — variable UI grotesk for pills and drawer copy
    IBM Plex Mono(OFL 1.1) — serial numbers, material specs and hints
"""
import base64
import os
import re
import urllib.request

UA = ("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 "
      "(KHTML, like Gecko) Chrome/120.0 Safari/537.36")

FAMILIES = [
    ("Bodoni Moda", "ital,opsz,wght@0,6..96,400..900;1,6..96,400..700"),
    ("Manrope", "wght@400..800"),
    ("IBM Plex Mono", "wght@400;500"),
]

CSS_URL = ("https://fonts.googleapis.com/css2?"
           + "&".join("family=" + f.replace(" ", "+") + ":" + v for f, v in FAMILIES)
           + "&display=swap")

here = os.path.dirname(os.path.abspath(__file__))
out_path = os.path.join(here, "..", "src", "fonts.css")

req = urllib.request.Request(CSS_URL, headers={"User-Agent": UA})
css = urllib.request.urlopen(req, timeout=60).read().decode()

blocks = re.findall(r"/\*\s*([a-z0-9\[\]-]+)\s*\*/\s*(@font-face\s*\{[^}]*\})", css)

seen = {}
rules = []
for subset, block in blocks:
    if subset != "latin":
        continue
    fam = re.search(r"font-family:\s*'([^']+)'", block).group(1)
    style = re.search(r"font-style:\s*(\w+)", block).group(1)
    url = re.search(r"url\(([^)]+)\)", block).group(1)
    mw = re.search(r"font-weight:\s*([^;]+);", block)
    weight = mw.group(1).strip() if mw else "400"
    if url not in seen:
        data = urllib.request.urlopen(
            urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60).read()
        seen[url] = base64.b64encode(data).decode()
        print("fetched", fam, style, weight, len(data), "bytes")
    rules.append((fam, style, weight, url))

# Merge duplicate faces (same family/style/url) into one weight range.
merged = {}
for fam, style, weight, url in rules:
    key = (fam, style, url)
    nums = [int(n) for n in re.findall(r"\d+", weight)] or [400]
    lo, hi = (min(nums), max(nums)) if len(nums) > 1 else (nums[0], nums[0])
    if key in merged:
        a, b = merged[key]
        merged[key] = (min(a, lo), max(b, hi))
    else:
        merged[key] = (lo, hi)

out_rules = []
for (fam, style, url), (lo, hi) in merged.items():
    span = str(lo) if lo == hi else "%d %d" % (lo, hi)
    out_rules.append(
        "@font-face{font-family:'%s';font-style:%s;font-weight:%s;"
        "font-display:swap;"
        "src:url(data:font/woff2;base64,%s) format('woff2');}"
        % (fam, style, span, seen[url]))

header = ("/* Lumen Atelier - self-hosted type. Latin-subset WOFF2 embedded as data URIs\n"
          "   so the static deploy stays text-only with zero font CDN requests.\n"
          "   Bodoni Moda (OFL 1.1) display / Manrope (OFL 1.1) UI / IBM Plex Mono (OFL 1.1) specs. */\n")
with open(out_path, "w") as fh:
    fh.write(header + "\n".join(out_rules) + "\n")
print("wrote", out_path, os.path.getsize(out_path), "bytes,", len(merged), "faces")
