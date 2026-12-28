// Bellini Brass — procedural CanvasTextures. Zero bitmap assets, zero network fetches:
// every surface map (brushed-metal micro grain, honed slate counter, contact shadow,
// gauge dials, engraved badge, PID readout, wood grain, cutaway label plates) is drawn
// deterministically at runtime.
import * as THREE from 'three'

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

// Deterministic PRNG (mulberry32) so every reload draws identical textures.
function rng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function finish(canvas, { repeat = [1, 1], srgb = false, aniso = 8, wrap = true } = {}) {
  const t = new THREE.CanvasTexture(canvas)
  t.wrapS = t.wrapT = wrap ? THREE.RepeatWrapping : THREE.ClampToEdgeWrapping
  t.repeat.set(repeat[0], repeat[1])
  t.anisotropy = aniso
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace
  t.needsUpdate = true
  return t
}

/* 1 — Brushed-metal micro grain: long horizontal hairlines in a tangent-space normal map
   (RGB around 0.5,0.5,1) plus a matching roughness map (streaky 0.72–1.0 noise). */
export function makeBrushedMaps() {
  const S = 512
  const nrm = makeCanvas(S, S)
  const rgh = makeCanvas(S, S)
  const nctx = nrm.getContext('2d')
  const rctx = rgh.getContext('2d')
  const nImg = nctx.createImageData(S, S)
  const rImg = rctx.createImageData(S, S)
  const r = rng(7001)
  // per-row streak coefficients so lines run horizontally across the whole tile
  const rowN = new Float32Array(S)
  const rowR = new Float32Array(S)
  for (let y = 0; y < S; y += 1) {
    rowN[y] = (r() - 0.5) * 0.55 + (r() - 0.5) * 0.25
    rowR[y] = r()
  }
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const o = (y * S + x) * 4
      // fine jitter along the row keeps the brush from looking ruled
      const jy = rowN[y] + (r() - 0.5) * 0.3
      const jx = (r() - 0.5) * 0.12
      const ny = jy * 0.5
      const nx = jx * 0.5
      const nz = Math.sqrt(Math.max(0.05, 1 - nx * nx - ny * ny))
      nImg.data[o] = Math.round((nx * 0.5 + 0.5) * 255)
      nImg.data[o + 1] = Math.round((ny * 0.5 + 0.5) * 255)
      nImg.data[o + 2] = Math.round((nz * 0.5 + 0.5) * 255)
      nImg.data[o + 3] = 255
      // roughness: horizontal hairlines (rowR) + a little salt
      const rr = 0.8 + (rowR[y] - 0.5) * 0.32 + (r() - 0.5) * 0.06
      const v = Math.max(0, Math.min(1, rr)) * 255
      rImg.data[o] = v
      rImg.data[o + 1] = v
      rImg.data[o + 2] = v
      rImg.data[o + 3] = 255
    }
  }
  nctx.putImageData(nImg, 0, 0)
  rctx.putImageData(rImg, 0, 0)
  return {
    normalMap: finish(nrm, { repeat: [2.5, 2.5], srgb: false, aniso: 4 }),
    roughnessMap: finish(rgh, { repeat: [2.5, 2.5], srgb: false, aniso: 4 }),
  }
}

/* 2 — Honed slate counter: slate slabs with faint mineral veining, fine speckle and a
   baked radial alpha (dense stone at the perimeter → translucent pool under the machine
   where the planar Reflector shows through). RGBA 1024². */
export function makeCounterTexture() {
  const S = 1024
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const r = rng(5213)
  ctx.fillStyle = '#3a4149'
  ctx.fillRect(0, 0, S, S)

  // Broad tonal clouds
  for (let i = 0; i < 380; i += 1) {
    const x = r() * S
    const y = r() * S
    const rad = 40 + r() * 190
    const light = r() > 0.48
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, light ? 'rgba(132,144,158,0.06)' : 'rgba(12,15,19,0.075)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  // Mineral veins — thin, pale, wandering
  for (let v = 0; v < 26; v += 1) {
    let x = r() * S
    let y = r() * S
    ctx.beginPath()
    ctx.moveTo(x, y)
    const steps = 6 + Math.floor(r() * 8)
    let ang = (r() < 0.5 ? 0.2 : 1.3) + (r() - 0.5) * 0.8
    for (let s = 0; s < steps; s += 1) {
      ang += (r() - 0.5) * 0.7
      const len = 30 + r() * 80
      x += Math.cos(ang) * len
      y += Math.sin(ang) * len
      ctx.lineTo(x, y)
    }
    ctx.strokeStyle = `rgba(196,207,220,${0.05 + r() * 0.085})`
    ctx.lineWidth = 0.7 + r() * 1.6
    ctx.stroke()
  }
  // Fine aggregate speckle
  for (let i = 0; i < 9000; i += 1) {
    const x = r() * S
    const y = r() * S
    const a = 0.03 + r() * 0.06
    ctx.fillStyle = r() > 0.55 ? `rgba(196,206,218,${a})` : `rgba(8,10,14,${a})`
    const s = 0.6 + r() * 1.7
    ctx.fillRect(x, y, s, s)
  }
  // Soft honed sheen drags
  ctx.lineWidth = 1
  for (let i = 0; i < 120; i += 1) {
    const y = r() * S
    const x = r() * S
    const w = 80 + r() * 300
    ctx.strokeStyle = `rgba(212,222,234,${0.007 + r() * 0.016})`
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + w, y + (r() - 0.5) * 5)
    ctx.stroke()
  }
  // Slab joints — 3 × 3
  const step = S / 3
  for (let k = 0; k <= 3; k += 1) {
    const p = Math.round(k * step) + 0.5
    ctx.strokeStyle = 'rgba(8,10,13,0.6)'
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke()
    ctx.strokeStyle = 'rgba(214,224,236,0.07)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(p + 2.5, 0); ctx.lineTo(p + 2.5, S); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, p + 2.5); ctx.lineTo(S, p + 2.5); ctx.stroke()
  }
  // Alpha: dense stone at the rim → clear pool in the middle where the mirror lives
  const img = ctx.getImageData(0, 0, S, S)
  const d = img.data
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const nx = (x / S - 0.5) * 2
      const ny = (y / S - 0.5) * 2
      const dist = Math.sqrt(nx * nx * 0.86 + ny * ny * 0.7)
      let k = Math.min(1, Math.max(0, (dist - 0.1) / 0.62))
      k = k * k * (3 - 2 * k)
      const o = (y * S + x) * 4 + 3
      d[o] = Math.round((0.7 + 0.3 * k) * 255)
    }
  }
  ctx.putImageData(img, 0, 0)
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}

/* 3 — Baked ambient-occlusion contact shadow under the machine footprint.
   Canvas 512² maps onto a 6.4 × 6.4 plane: base footprint is x ±1.95, z −2.05..2.3. */
export function makeContactShadow() {
  const S = 512
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, S, S)
  const u = (m) => ((m + 3.2) / 6.4) * S // world metres (decimetres) → canvas
  const blob = (cx, cy, rx, ry, a) => {
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(rx, ry)
    const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gg.addColorStop(0, `rgba(3,5,8,${a})`)
    gg.addColorStop(0.58, `rgba(3,5,8,${a * 0.6})`)
    gg.addColorStop(1, 'rgba(3,5,8,0)')
    ctx.fillStyle = gg
    ctx.beginPath()
    ctx.arc(0, 0, 1, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
  }
  // wide soft pool around the base
  blob(u(0.12), u(0.1), S * 0.31, S * 0.32, 0.5)
  // base footprint (x ±1.85, z −1.95..2.2 → centre z 0.125)
  blob(u(0), u(0.125), S * 0.2, S * 0.235, 0.7)
  // four feet contact patches
  for (const x of [-1.4, 1.4]) {
    for (const z of [-1.55, 1.72]) {
      blob(u(x), u(z), S * 0.045, S * 0.05, 0.9)
    }
  }
  return finish(c, { repeat: [1, 1], srgb: false, aniso: 4, wrap: false })
}

/* 4 — Gauge dials. 'brew' = 0–16 bar pump pressure, 'steam' = 0–3 bar boiler pressure.
   Cool porcelain face (not warm cream), charcoal ticks, an emerald target band. */
export function makeDialTexture(kind = 'brew') {
  const S = 512
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const cx = S / 2
  const cy = S / 2
  const R = S * 0.47

  // porcelain face with a soft off-centre light falloff
  const g = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.3, R * 0.1, cx, cy, R)
  g.addColorStop(0, '#F2F4EF')
  g.addColorStop(0.62, '#E3E7E1')
  g.addColorStop(1, '#C9CFC8')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(cx, cy, R, 0, Math.PI * 2)
  ctx.fill()

  // thin inner ring
  ctx.strokeStyle = 'rgba(26,30,36,0.55)'
  ctx.lineWidth = 3
  ctx.beginPath()
  ctx.arc(cx, cy, R * 0.9, 0, Math.PI * 2)
  ctx.stroke()

  const max = kind === 'brew' ? 16 : 3
  const minor = kind === 'brew' ? 0.5 : 0.1
  const major = kind === 'brew' ? 2 : 0.5
  const labelEvery = kind === 'brew' ? 2 : 0.5
  const a0 = 135
  const sweep = 270
  const ang = (v) => ((a0 + (v / max) * sweep) * Math.PI) / 180

  // target band arc — emerald (8–10 bar) on the brew gauge, brass (1.0–1.5) on steam
  const bandFrom = kind === 'brew' ? 8 : 1.0
  const bandTo = kind === 'brew' ? 10 : 1.5
  ctx.strokeStyle = kind === 'brew' ? 'rgba(44,107,87,0.9)' : 'rgba(200,155,84,0.95)'
  ctx.lineWidth = R * 0.075
  ctx.lineCap = 'butt'
  ctx.beginPath()
  ctx.arc(cx, cy, R * 0.76, ang(bandFrom), ang(bandTo))
  ctx.stroke()

  // ticks
  const steps = Math.round(max / minor)
  for (let i = 0; i <= steps; i += 1) {
    const v = i * minor
    const a = ang(v)
    const isMajor = Math.abs(v / major - Math.round(v / major)) < 1e-6
    const len = isMajor ? R * 0.15 : R * 0.075
    const r1 = R * 0.885
    const r0 = r1 - len
    ctx.strokeStyle = isMajor ? '#1A1E24' : 'rgba(26,30,36,0.62)'
    ctx.lineWidth = isMajor ? 5 : 2.4
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * r0, cy + Math.sin(a) * r0)
    ctx.lineTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
    ctx.stroke()
  }

  // numerals
  ctx.fillStyle = '#1A1E24'
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  const numR = R * 0.6
  for (let v = 0; v <= max + 1e-6; v += labelEvery) {
    const a = ang(v)
    const txt = kind === 'brew' ? String(Math.round(v)) : String(v).replace(/\.0$/, '')
    const x = cx + Math.cos(a) * numR
    const y = cy + Math.sin(a) * numR
    const fs = kind === 'brew' ? (txt.length > 1 ? 46 : 54) : 54
    ctx.font = `600 ${fs}px "Bodoni Moda", Georgia, "Times New Roman", serif`
    ctx.fillText(txt, x, y + 2)
  }

  // unit + brand
  ctx.font = '600 30px "Geist Mono", monospace'
  ctx.fillStyle = 'rgba(26,30,36,0.78)'
  ctx.fillText('bar', cx, cy + R * 0.42)
  ctx.font = '600 22px "Geist Mono", monospace'
  ctx.fillStyle = 'rgba(26,30,36,0.55)'
  ctx.fillText(kind === 'brew' ? 'POMPA' : 'CALDAIA', cx, cy - R * 0.46)
  ctx.font = '600 20px "Bodoni Moda", Georgia, serif'
  ctx.fillText('BELLINI', cx, cy + R * 0.68)

  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}

/* 5 — Engraved BELLINI badge (transparent canvas → brass letters on the fascia). */
export function makeBadgeTexture() {
  const W = 1024
  const H = 180
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'

  const spaced = (text, cx, y, spacing) => {
    let total = 0
    const widths = []
    for (const ch of text) {
      const w = ctx.measureText(ch).width
      widths.push(w)
      total += w + spacing
    }
    total -= spacing
    let x = cx - total / 2
    let i = 0
    for (const ch of text) {
      ctx.fillText(ch, x + widths[i] / 2, y)
      x += widths[i] + spacing
      i += 1
    }
  }

  ctx.font = '600 104px "Bodoni Moda", Georgia, "Times New Roman", serif'
  // dark recessed shadow
  ctx.fillStyle = 'rgba(8,10,13,0.75)'
  spaced('BELLINI BRASS', W / 2 + 3, 80 + 5, 16)
  // brass gradient fill
  const g = ctx.createLinearGradient(0, 28, 0, 136)
  g.addColorStop(0, '#F6DCAC')
  g.addColorStop(0.45, '#CFA363')
  g.addColorStop(0.55, '#A87B3F')
  g.addColorStop(1, '#E9C588')
  ctx.fillStyle = g
  spaced('BELLINI BRASS', W / 2, 80, 16)
  // rule + small subline
  ctx.fillStyle = 'rgba(214,178,116,0.8)'
  ctx.fillRect(W / 2 - 190, 142, 380, 2.5)
  ctx.font = '600 22px "Geist Mono", monospace'
  ctx.fillStyle = 'rgba(224,196,142,0.9)'
  ctx.fillText('D U A L   B O I L E R   ·   M I L A N O', W / 2, 162)

  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}

/* 6 — PID readout (emerald digits on smoked glass). */
export function makePidTexture() {
  const W = 512
  const H = 160
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#0C1114'
  ctx.fillRect(0, 0, W, H)
  // subtle glass sweep
  const g = ctx.createLinearGradient(0, 0, W, H)
  g.addColorStop(0, 'rgba(120,160,150,0.10)')
  g.addColorStop(0.45, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, W, H)
  ctx.textBaseline = 'middle'
  ctx.textAlign = 'left'
  ctx.font = '600 92px "Geist Mono", monospace'
  ctx.shadowColor = 'rgba(80,235,180,0.85)'
  ctx.shadowBlur = 22
  ctx.fillStyle = '#8CF2CE'
  ctx.fillText('93.0', 34, H / 2 + 4)
  ctx.shadowBlur = 12
  ctx.font = '600 44px "Geist Mono", monospace'
  ctx.fillText('°C', 300, H / 2 - 10)
  ctx.shadowBlur = 0
  ctx.font = '500 22px "Geist Mono", monospace'
  ctx.fillStyle = 'rgba(150,235,205,0.72)'
  ctx.fillText('BREW', 402, 46)
  ctx.fillStyle = '#C89B54'
  ctx.fillText('9.0', 402, 86)
  ctx.fillStyle = 'rgba(150,235,205,0.5)'
  ctx.fillText('BAR', 402, 118)
  ctx.strokeStyle = 'rgba(200,155,84,0.4)'
  ctx.lineWidth = 4
  ctx.strokeRect(2, 2, W - 4, H - 4)
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}

/* 7 — Wood grain for the portafilter handle and brew paddle. 512 × 128, grain along X. */
export function makeWoodTexture({ base, dark, light }, seed = 3301) {
  const W = 512
  const H = 128
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  const r = rng(seed)
  ctx.fillStyle = base
  ctx.fillRect(0, 0, W, H)
  // broad tonal bands
  for (let i = 0; i < 26; i += 1) {
    const y = r() * H
    const h = 4 + r() * 16
    ctx.fillStyle = r() > 0.5 ? hexA(light, 0.1 + r() * 0.14) : hexA(dark, 0.12 + r() * 0.18)
    ctx.beginPath()
    ctx.moveTo(0, y)
    for (let x = 0; x <= W; x += 32) ctx.lineTo(x, y + Math.sin((x / W) * Math.PI * 2 + i) * 2.2)
    ctx.lineTo(W, y + h)
    for (let x = W; x >= 0; x -= 32) ctx.lineTo(x, y + h + Math.sin((x / W) * Math.PI * 2 + i) * 2.2)
    ctx.closePath()
    ctx.fill()
  }
  // fine pores / grain lines
  for (let i = 0; i < 240; i += 1) {
    const y = r() * H
    const x0 = r() * W * 0.6
    const len = 60 + r() * 260
    ctx.strokeStyle = r() > 0.45 ? hexA(dark, 0.18 + r() * 0.26) : hexA(light, 0.12 + r() * 0.2)
    ctx.lineWidth = 0.5 + r() * 1.3
    ctx.beginPath()
    ctx.moveTo(x0, y)
    ctx.bezierCurveTo(x0 + len * 0.33, y + (r() - 0.5) * 3, x0 + len * 0.66, y + (r() - 0.5) * 3, x0 + len, y + (r() - 0.5) * 2)
    ctx.stroke()
  }
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: true })
}

function hexA(hex, a) {
  const n = parseInt(hex.slice(1), 16)
  return `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`
}

/* 9 — Soft studio backdrop glow (a wide elliptical wash that sits behind the machine). */
export function makeBackdropTexture() {
  const W = 512
  const H = 512
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  ctx.save()
  ctx.translate(W / 2, H * 0.46)
  ctx.scale(1, 0.68)
  const g = ctx.createRadialGradient(0, 0, 0, 0, 0, W * 0.5)
  g.addColorStop(0, 'rgba(255,255,255,0.82)')
  g.addColorStop(0.32, 'rgba(255,255,255,0.44)')
  g.addColorStop(0.66, 'rgba(255,255,255,0.13)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.beginPath()
  ctx.arc(0, 0, W * 0.5, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
  return finish(c, { repeat: [1, 1], srgb: false, aniso: 4, wrap: false })
}

/* 8 — Cutaway label plates (sprites): rounded dark pill, brass bullet, Switzer text. */
export function makeLabelTexture(text, sub = '') {
  const W = 640
  const H = sub ? 168 : 116
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  const r = 26
  const pad = 6
  ctx.beginPath()
  ctx.roundRect(pad, pad, W - pad * 2, H - pad * 2, r)
  ctx.fillStyle = 'rgba(14, 17, 22, 0.88)'
  ctx.fill()
  ctx.lineWidth = 3
  ctx.strokeStyle = 'rgba(200, 155, 84, 0.7)'
  ctx.stroke()
  // brass bullet
  ctx.fillStyle = '#C89B54'
  ctx.beginPath()
  ctx.arc(52, sub ? 56 : H / 2, 12, 0, Math.PI * 2)
  ctx.fill()
  ctx.textAlign = 'left'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = '#F3F6F9'
  ctx.font = '600 46px Switzer, "Helvetica Neue", Arial, sans-serif'
  ctx.fillText(text, 86, sub ? 58 : H / 2 + 2)
  if (sub) {
    ctx.fillStyle = 'rgba(200, 155, 84, 0.95)'
    ctx.font = '500 30px "Geist Mono", monospace'
    ctx.fillText(sub, 86, 116)
  }
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}
