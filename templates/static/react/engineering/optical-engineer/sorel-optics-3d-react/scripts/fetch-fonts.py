import base64, re, urllib.request, os

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0 Safari/537.36"
FAMS = [
  ("Bricolage Grotesque", "family=Bricolage+Grotesque:opsz,wght@12..96,200..800"),
  ("Hanken Grotesk", "family=Hanken+Grotesk:ital,wght@0,300..800;1,300..800"),
  ("Fragment Mono", "family=Fragment+Mono:ital@0;1"),
]
out = ["/* Sorel Optics - self-hosted type. Latin WOFF2 subsets embedded as data URIs so the static deploy stays text-only with zero external font requests.",
       "   Bricolage Grotesque (SIL OFL 1.1) display / Hanken Grotesk (SIL OFL 1.1) UI / Fragment Mono (SIL OFL 1.1) lens markings. */"]
for name, q in FAMS:
    url = f"https://fonts.googleapis.com/css2?{q}&display=swap"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    css = urllib.request.urlopen(req, timeout=30).read().decode()
    blocks = re.findall(r"/\*\s*([a-z0-9-]+)\s*\*/\s*@font-face\s*\{([^}]+)\}", css)
    seen = set()
    for subset, body in blocks:
        if subset != "latin": continue
        style = re.search(r"font-style:\s*([^;]+);", body).group(1).strip()
        weight = re.search(r"font-weight:\s*([^;]+);", body).group(1).strip()
        src = re.search(r"url\((https://[^)]+\.woff2)\)", body).group(1)
        key = (style, weight)
        if key in seen: continue
        seen.add(key)
        data = urllib.request.urlopen(urllib.request.Request(src, headers={"User-Agent": UA}), timeout=30).read()
        b64 = base64.b64encode(data).decode()
        out.append(f"@font-face{{font-family:'{name}';font-style:{style};font-weight:{weight};font-display:swap;src:url(data:font/woff2;base64,{b64}) format('woff2');}}")
        print(name, style, weight, len(data), "bytes")
open("src/fonts.css", "w").write("\n".join(out) + "\n")
print("fonts.css", os.path.getsize("src/fonts.css"), "bytes")
