#!/usr/bin/env python3
"""Embed Switzer + Commit Mono as base64 WOFF2 data URIs (no font requests)."""
import base64, pathlib

SRC = pathlib.Path('/workspace/.cache/zingara/fonts')
FACES = [
    ('Switzer', 400, 'switzer-400.woff2'),
    ('Switzer', 600, 'switzer-600.woff2'),
    ('Switzer', 700, 'switzer-700.woff2'),
    ('Switzer', 800, 'switzer-800.woff2'),
    ('Commit Mono', 400, 'commitmono-latin.woff2'),
]
out = ['/* Vespera Atelier - type embedded as WOFF2 data URIs. No font requests. */']
for fam, weight, name in FACES:
    data = base64.b64encode((SRC / name).read_bytes()).decode('ascii')
    out.append(
        "@font-face{font-family:'%s';font-style:normal;font-weight:%d;font-display:swap;"
        "src:url(data:font/woff2;base64,%s) format('woff2');}" % (fam, weight, data)
    )
pathlib.Path('/workspace/templates/vespera-atelier/assets/fonts.css').write_text('\n'.join(out) + '\n')
print('fonts.css', pathlib.Path('/workspace/templates/vespera-atelier/assets/fonts.css').stat().st_size, 'bytes')
