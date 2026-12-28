#!/usr/bin/env python3
"""Build the Camila Reyes hero cutout.

Source: Pexels photo 13188831 "Woman in Suit" by Marcos Felipe (Pexels License, free).
  https://www.pexels.com/photo/woman-in-suit-13188831/
Background removed with rembg (isnet-general-use) -> editorial desaturated grade ->
crisp Soft Pearl (#FAF4F6) contour outline (~4.5 px at 1200 px tall => ~2.6-3 px on screen).
Outputs:
  templates/camila-reyes-coach-react/src/assets/cutout.webp  (transparent, text-deployable via base64)
  camila-work/cutout-preview.jpg (on #1E0B14)
  camila-work/cutout-edges.jpg   (2x zoom on hair/shoulder edge to check alpha)
"""
import pathlib
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

HERE = pathlib.Path('/workspace/camila-work')
ROOT = pathlib.Path('/workspace/templates/camila-reyes-coach-react')
(ROOT / 'src/assets').mkdir(parents=True, exist_ok=True)

SRC = HERE / 'cut-isnet-general-use.png'
TARGET_H = 1200
OUTLINE_PX = 5          # at 1200 px tall -> 2.6-3.0 CSS px at 640-760 px display height
PEARL = (250, 244, 246)
PLUM = np.array([0x1E, 0x0B, 0x14], dtype=np.float32) / 255.0

im = Image.open(SRC).convert('RGBA')
# crop to alpha bounds with small margin
bbox = im.getchannel('A').getbbox()
pad = 30
l, t, r, b = bbox
l = max(0, l - pad); t = max(0, t - pad); r = min(im.width, r + pad); b = min(im.height, b + pad)
im = im.crop((l, t, r, b))
scale = TARGET_H / im.height
im = im.resize((round(im.width * scale), TARGET_H), Image.LANCZOS)
print('cropped/resized ->', im.size)

arr = np.asarray(im).astype(np.float32) / 255.0
rgb = arr[..., :3]
a = arr[..., 3]

# ---- editorial desaturated grade, plum shadows, warm ivory highlights ----
lum = 0.299 * rgb[..., 0] + 0.587 * rgb[..., 1] + 0.114 * rgb[..., 2]
rgb = lum[..., None] + (rgb - lum[..., None]) * 0.76          # gentle desaturation
rgb = (rgb - 0.5) * 1.07 + 0.5                                # soft contrast
sh = (1.0 - lum)[..., None] ** 1.6
rgb = rgb * (1 - 0.13 * sh) + PLUM * (0.13 * sh)              # shadows fall toward burgundy plum
hi = (lum[..., None] ** 2.2)
rgb = rgb * (1 - 0.08 * hi) + np.array([1.0, 0.945, 0.925], dtype=np.float32) * (0.08 * hi)
rgb = np.clip(rgb, 0, 1)
# gentle warm lift on skin/midtones (rose-copper breath, very subtle)
rgb[..., 0] = np.clip(rgb[..., 0] * 1.015, 0, 1)
rgb[..., 1] = np.clip(rgb[..., 1] * 0.995, 0, 1)
rgb[..., 2] = np.clip(rgb[..., 2] * 0.99, 0, 1)

# ---- crisp contour outline (dilate hard mask with a disk) ----
hard = a > 0.5
yy, xx = np.mgrid[-OUTLINE_PX:OUTLINE_PX + 1, -OUTLINE_PX:OUTLINE_PX + 1]
disk = (xx * xx + yy * yy) <= (OUTLINE_PX + 0.35) ** 2
dilated = ndimage.binary_dilation(hard, structure=disk)
outline_mask = dilated.astype(np.float32)
outline_soft = ndimage.gaussian_filter(outline_mask, sigma=0.65)
# make sure the outline is fully opaque away from the edge
outline_soft = np.clip(outline_soft * 1.25, 0, 1)

H, W = hard.shape
canvas = np.zeros((H, W, 4), dtype=np.float32)
# layer 1: outline
canvas[..., 0] = PEARL[0] / 255.0
canvas[..., 1] = PEARL[1] / 255.0
canvas[..., 2] = PEARL[2] / 255.0
canvas[..., 3] = outline_soft
# layer 2: graded cutout over outline (straight alpha over)
oa = a[..., None]
ca = canvas[..., 3:4]
out_a = oa + ca * (1 - oa)
out_rgb = (rgb * oa + canvas[..., :3] * ca * (1 - oa)) / np.maximum(out_a, 1e-6)
out = np.concatenate([out_rgb, out_a], axis=-1)
out = np.clip(out, 0, 1)

res = Image.fromarray((out * 255 + 0.5).astype(np.uint8), 'RGBA')
# trim to final alpha bounds with 8px margin
bb = res.getchannel('A').getbbox()
m = 8
bb = (max(0, bb[0] - m), max(0, bb[1] - m), min(res.width, bb[2] + m), min(res.height, bb[3] + m))
res = res.crop(bb)
print('final', res.size, 'alpha extrema', res.getchannel('A').getextrema())

webp = ROOT / 'src/assets/cutout.webp'
res.save(webp, 'WEBP', quality=90, method=6)
print('webp', webp.stat().st_size // 1024, 'kB')

# preview on plum
bg = Image.new('RGB', res.size, (0x1E, 0x0B, 0x14))
bg.paste(res, (0, 0), res)
prev = bg.copy(); prev.thumbnail((720, 1100))
prev.save(HERE / 'cutout-preview.jpg', quality=90)

# edge zoom: hair/shoulder region
edge = bg.crop((int(res.width * 0.42), int(res.height * 0.02), int(res.width * 0.86), int(res.height * 0.30)))
edge.save(HERE / 'cutout-edges.jpg', quality=92)
print('previews saved')
