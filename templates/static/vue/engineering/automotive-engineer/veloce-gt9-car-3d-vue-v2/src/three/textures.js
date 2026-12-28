// Veloce GT-9 — procedural CanvasTextures. Zero bitmap assets, zero network fetches:
// every surface map (metallic flake, showroom concrete, contact shadow, brake rotor,
// intake mesh, carbon twill, GT-9 badge) is drawn deterministically at runtime.
import * as THREE from 'three'

function makeCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

// Deterministic PRNG (mulberry32) so every frame / reload draws identical textures.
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

/* 1 — Metallic micro-flake: a tangent-space normal map (RGB noise around 0.5,0.5,1)
   plus a matching roughness map (grayscale 0.80–0.98) multiplied into the 0.24 base. */
export function makeFlakeMaps() {
  const S = 256
  const nrm = makeCanvas(S, S)
  const rgh = makeCanvas(S, S)
  const nctx = nrm.getContext('2d')
  const rctx = rgh.getContext('2d')
  const nImg = nctx.createImageData(S, S)
  const rImg = rctx.createImageData(S, S)
  const r = rng(9107)
  for (let i = 0; i < S * S; i += 1) {
    const a = (r() - 0.5) * 0.9
    const b = (r() - 0.5) * 0.9
    const len = Math.sqrt(a * a + b * b + 1)
    const o = i * 4
    nImg.data[o] = Math.round((a / len * 0.5 + 0.5) * 255)
    nImg.data[o + 1] = Math.round((b / len * 0.5 + 0.5) * 255)
    nImg.data[o + 2] = Math.round((1 / len * 0.5 + 0.5) * 255)
    nImg.data[o + 3] = 255
    const v = Math.round((0.82 + r() * 0.16) * 255)
    rImg.data[o] = v
    rImg.data[o + 1] = Math.round(v * 0.94)
    rImg.data[o + 2] = v
    rImg.data[o + 3] = 255
  }
  nctx.putImageData(nImg, 0, 0)
  rctx.putImageData(rImg, 0, 0)
  return {
    normalMap: finish(nrm, { repeat: [22, 16], srgb: false, aniso: 4 }),
    roughnessMap: finish(rgh, { repeat: [22, 16], srgb: false, aniso: 4 }),
  }
}

/* 2 — Showroom concrete / epoxy floor: brushed slate slabs, expansion joints,
   aggregate speckle and a baked radial alpha fade (reflection strongest under the car,
   concrete denser toward the perimeter). RGBA canvas 1024². */
export function makeFloorTexture() {
  const S = 1024
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const r = rng(4211)
  ctx.fillStyle = '#46505c'
  ctx.fillRect(0, 0, S, S)

  // Broad tonal mottling clouds
  for (let i = 0; i < 420; i += 1) {
    const x = r() * S
    const y = r() * S
    const rad = 40 + r() * 170
    const light = r() > 0.5
    const g = ctx.createRadialGradient(x, y, 0, x, y, rad)
    g.addColorStop(0, light ? 'rgba(126,138,152,0.055)' : 'rgba(8,10,13,0.075)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    ctx.fillStyle = g
    ctx.fillRect(x - rad, y - rad, rad * 2, rad * 2)
  }
  // Fine aggregate speckle
  for (let i = 0; i < 9000; i += 1) {
    const x = r() * S
    const y = r() * S
    const a = 0.03 + r() * 0.07
    ctx.fillStyle = r() > 0.55 ? `rgba(190,200,214,${a})` : `rgba(5,7,10,${a})`
    const s = 0.6 + r() * 1.8
    ctx.fillRect(x, y, s, s)
  }
  // Long brushed epoxy drags
  ctx.lineWidth = 1
  for (let i = 0; i < 140; i += 1) {
    const y = r() * S
    const x = r() * S
    const w = 80 + r() * 320
    ctx.strokeStyle = `rgba(210,220,232,${0.008 + r() * 0.018})`
    ctx.beginPath()
    ctx.moveTo(x, y)
    ctx.lineTo(x + w, y + (r() - 0.5) * 4)
    ctx.stroke()
  }
  // Expansion joints — 4 × 4 slabs
  const step = S / 4
  for (let k = 0; k <= 4; k += 1) {
    const p = Math.round(k * step) + 0.5
    ctx.strokeStyle = 'rgba(7,9,12,0.62)'
    ctx.lineWidth = 3
    ctx.beginPath(); ctx.moveTo(p, 0); ctx.lineTo(p, S); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, p); ctx.lineTo(S, p); ctx.stroke()
    ctx.strokeStyle = 'rgba(214,224,236,0.075)'
    ctx.lineWidth = 1
    ctx.beginPath(); ctx.moveTo(p + 2.5, 0); ctx.lineTo(p + 2.5, S); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(0, p + 2.5); ctx.lineTo(S, p + 2.5); ctx.stroke()
  }
  // Alpha channel: dense concrete at perimeter → translucent centre (reflection reads there)
  const img = ctx.getImageData(0, 0, S, S)
  const d = img.data
  for (let y = 0; y < S; y += 1) {
    for (let x = 0; x < S; x += 1) {
      const nx = (x / S - 0.5) * 2
      const ny = (y / S - 0.5) * 2
      const dist = Math.sqrt(nx * nx + ny * ny)
      let k = Math.min(1, Math.max(0, (dist - 0.16) / 0.62))
      k = k * k * (3 - 2 * k)
      const o = (y * S + x) * 4 + 3
      d[o] = Math.round((0.74 + 0.26 * k) * 255)
    }
  }
  ctx.putImageData(img, 0, 0)
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}

/* 3 — Baked under-body ambient-occlusion contact shadow: soft ellipse under the chassis
   plus four darker contact patches beneath each tire. Canvas 512 × 284 (plane 6.2 × 3.44 m). */
export function makeContactShadow() {
  const W = 512
  const H = 284
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  const blob = (cx, cy, rx, ry, a) => {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, 1)
    // Draw via transform so the gradient is elliptical
    ctx.save()
    ctx.translate(cx, cy)
    ctx.scale(rx, ry)
    const gg = ctx.createRadialGradient(0, 0, 0, 0, 0, 1)
    gg.addColorStop(0, `rgba(2,3,5,${a})`)
    gg.addColorStop(0.55, `rgba(2,3,5,${a * 0.62})`)
    gg.addColorStop(1, 'rgba(2,3,5,0)')
    ctx.fillStyle = gg
    ctx.beginPath()
    ctx.arc(0, 0, 1, 0, Math.PI * 2)
    ctx.fill()
    ctx.restore()
    return g
  }
  // Chassis core
  blob(W * 0.5, H * 0.52, W * 0.46, H * 0.36, 0.62)
  blob(W * 0.5, H * 0.54, W * 0.36, H * 0.26, 0.55)
  // Tires (x = ±1.42, ±1.36 mapped into [-3.1, 3.1]; z = ±0.84 mapped into [-1.72, 1.72])
  const tx = (x) => ((x + 3.1) / 6.2) * W
  const tz = (z) => ((z + 1.72) / 3.44) * H
  for (const x of [1.42, -1.36]) {
    for (const z of [0.84, -0.84]) {
      blob(tx(x), tz(z), W * 0.088, H * 0.105, 0.88)
    }
  }
  return finish(c, { repeat: [1, 1], srgb: false, aniso: 4, wrap: false })
}

/* 4 — Cross-drilled carbon-ceramic brake rotor face (256²). */
export function makeRotorTexture() {
  const S = 256
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const r = rng(77)
  const g = ctx.createRadialGradient(S / 2, S / 2, S * 0.18, S / 2, S / 2, S * 0.5)
  g.addColorStop(0, '#5c626c')
  g.addColorStop(0.5, '#8a919c')
  g.addColorStop(0.82, '#6d747f')
  g.addColorStop(1, '#4c525c')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, S, S)
  // concentric lathe / brush rings
  for (let i = 0; i < 90; i += 1) {
    const rad = S * 0.16 + r() * S * 0.34
    ctx.strokeStyle = r() > 0.5 ? `rgba(225,232,240,${0.05 + r() * 0.08})` : `rgba(10,12,15,${0.08 + r() * 0.1})`
    ctx.lineWidth = 0.7 + r() * 1.3
    ctx.beginPath()
    ctx.arc(S / 2, S / 2, rad, 0, Math.PI * 2)
    ctx.stroke()
  }
  // cross-drilled holes, two staggered rings
  for (const [ring, count] of [[0.27, 14], [0.335, 18]]) {
    for (let i = 0; i < count; i += 1) {
      const a = (i / count) * Math.PI * 2 + ring * 9
      const x = S / 2 + Math.cos(a) * S * ring
      const y = S / 2 + Math.sin(a) * S * ring
      ctx.fillStyle = 'rgba(8,9,12,0.92)'
      ctx.beginPath()
      ctx.arc(x, y, S * 0.014, 0, Math.PI * 2)
      ctx.fill()
      ctx.strokeStyle = 'rgba(220,228,238,0.35)'
      ctx.lineWidth = 1
      ctx.stroke()
    }
  }
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 4, wrap: false })
}

/* 5 — Recessed intake mesh (dark diamond grille). 256 × 64. */
export function makeGrilleTexture() {
  const W = 256
  const H = 64
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.fillStyle = '#07090c'
  ctx.fillRect(0, 0, W, H)
  ctx.strokeStyle = 'rgba(128,140,156,0.42)'
  ctx.lineWidth = 1.2
  for (let x = -H; x < W + H; x += 12) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x + H, H); ctx.stroke()
    ctx.beginPath(); ctx.moveTo(x + H, 0); ctx.lineTo(x, H); ctx.stroke()
  }
  ctx.fillStyle = 'rgba(0,0,0,0.35)'
  ctx.fillRect(0, 0, W, 10)
  ctx.fillRect(0, H - 10, W, 10)
  return finish(c, { repeat: [2, 1], srgb: true, aniso: 4, wrap: true })
}

/* 6 — Satin carbon-fibre twill. 128². */
export function makeCarbonTexture() {
  const S = 128
  const c = makeCanvas(S, S)
  const ctx = c.getContext('2d')
  const cell = 16
  for (let y = 0; y < S / cell; y += 1) {
    for (let x = 0; x < S / cell; x += 1) {
      const warp = (x + y) % 2 === 0
      const g = ctx.createLinearGradient(x * cell, y * cell, (x + 1) * cell, (y + 1) * cell)
      if (warp) {
        g.addColorStop(0, '#1f2329')
        g.addColorStop(0.5, '#2a2f37')
        g.addColorStop(1, '#191c21')
      } else {
        g.addColorStop(0, '#16191d')
        g.addColorStop(0.5, '#21252b')
        g.addColorStop(1, '#121418')
      }
      ctx.fillStyle = g
      ctx.fillRect(x * cell, y * cell, cell, cell)
    }
  }
  return finish(c, { repeat: [3, 2], srgb: true, aniso: 8, wrap: true })
}

/* 7 — Engraved GT-9 rear badge (transparent canvas → alpha-tested metallic letters). */
export function makeBadgeTexture(text = 'GT-9') {
  const W = 512
  const H = 160
  const c = makeCanvas(W, H)
  const ctx = c.getContext('2d')
  ctx.clearRect(0, 0, W, H)
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.font = '700 112px Sora, "Helvetica Neue", Arial, sans-serif'
  try { ctx.letterSpacing = '10px' } catch (e) { /* older engines */ }
  // engraved edge highlight + metallic fill
  ctx.fillStyle = 'rgba(255,255,255,0.35)'
  ctx.fillText(text, W / 2 + 3, H / 2 + 5)
  const g = ctx.createLinearGradient(0, 24, 0, H - 24)
  g.addColorStop(0, '#f4f7fa')
  g.addColorStop(0.45, '#b9c1cb')
  g.addColorStop(0.55, '#8e97a3')
  g.addColorStop(1, '#e6ebf1')
  ctx.fillStyle = g
  ctx.fillText(text, W / 2, H / 2)
  return finish(c, { repeat: [1, 1], srgb: true, aniso: 8, wrap: false })
}
