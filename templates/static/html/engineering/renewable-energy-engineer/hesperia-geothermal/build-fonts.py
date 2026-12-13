#!/usr/bin/env python3
"""Inline the woff2 files into assets/fonts.css as data URIs.

Static csb.app delivery stores text only, so the stylesheet carries the type.
Run after changing the font files:  python3 build-fonts.py
"""
import base64
import pathlib

ROOT = pathlib.Path(__file__).parent
FONTS = ROOT / 'assets' / 'fonts'
OUT = ROOT / 'assets' / 'fonts.css'

FACES = [
    ('Switzer', 'switzer-400.woff2', 400),
    ('Switzer', 'switzer-500.woff2', 500),
    ('Switzer', 'switzer-600.woff2', 600),
    ('Switzer', 'switzer-700.woff2', 700),
    ('Commit Mono', 'commit-mono-400.woff2', 400),
    ('Commit Mono', 'commit-mono-700.woff2', 700),
]

parts = [
    '/* Kuroshio Acoustics — self-hosted type.\n'
    '   Switzer (Indian Type Foundry, Fontshare free licence)\n'
    '   Commit Mono (Eigil Nikolajsen, SIL Open Font Licence 1.1)\n'
    '   Inlined as woff2 data URIs so the pages make no font request. */\n\n'
]
for family, name, weight in FACES:
    data = base64.b64encode((FONTS / name).read_bytes()).decode('ascii')
    parts.append(
        "@font-face{font-family:'%s';src:url(data:font/woff2;base64,%s) format('woff2');"
        'font-weight:%d;font-style:normal;font-display:swap}\n' % (family, data, weight)
    )

OUT.write_text(''.join(parts), encoding='utf-8')
print('%s  %.1f KB' % (OUT, OUT.stat().st_size / 1024))
