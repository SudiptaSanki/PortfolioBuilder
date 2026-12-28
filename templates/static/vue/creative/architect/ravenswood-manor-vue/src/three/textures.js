// Ravenswood Estate — procedural canvas textures. Zero bitmap assets: every
// surface (checker marble, parquet, flagstone, ashlar, panelling, rugs, the
// moonlit windows, the 1903 map, portraits) is drawn once at boot on a 2D
// canvas and uploaded as a THREE.CanvasTexture.
import * as THREE from 'three'

function mkCanvas(w, h) {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return c
}

function rng(seed) {
  let s = seed >>> 0
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0
    return s / 4294967296
  }
}

function finish(c, { srgb = true, aniso = 8 } = {}) {
  const t = new THREE.CanvasTexture(c)
  t.wrapS = t.wrapT = THREE.RepeatWrapping
  if (srgb) t.colorSpace = THREE.SRGBColorSpace
  t.anisotropy = aniso
  return t
}

function shade(hex, f) {
  const c = new THREE.Color(hex)
  c.multiplyScalar(f)
  return '#' + c.getHexString()
}

// ── Floors ───────────────────────────────────────────────────────────────
export function checkerFloor() {
  const S = 1024
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(1894)
  const N = 8
  const t = S / N
  for (let j = 0; j < N; j += 1) {
    for (let i = 0; i < N; i += 1) {
      const dark = (i + j) % 2 === 0
      const px = i * t
      const py = j * t
      const g = x.createLinearGradient(px, py, px + t, py + t)
      const j0 = (r() - 0.5) * 0.08
      if (dark) {
        g.addColorStop(0, shade('#1c2936', 1 + j0))
        g.addColorStop(1, shade('#121b25', 1 + j0))
      } else {
        g.addColorStop(0, shade('#b6bdc3', 1 + j0))
        g.addColorStop(1, shade('#959ea6', 1 + j0))
      }
      x.fillStyle = g
      x.fillRect(px, py, t, t)
      // marble veins
      x.save()
      x.beginPath()
      x.rect(px, py, t, t)
      x.clip()
      const veins = dark ? 3 : 5
      for (let v = 0; v < veins; v += 1) {
        x.strokeStyle = dark ? `rgba(150,175,200,${0.05 + r() * 0.07})` : `rgba(70,82,94,${0.07 + r() * 0.1})`
        x.lineWidth = 0.6 + r() * 1.6
        x.beginPath()
        let vx = px + r() * t
        let vy = py - 4
        x.moveTo(vx, vy)
        for (let k = 0; k < 5; k += 1) {
          vx += (r() - 0.5) * 34
          vy += t / 5
          x.lineTo(vx, vy)
        }
        x.stroke()
      }
      // soft wear at tile centre
      const wg = x.createRadialGradient(px + t / 2, py + t / 2, 4, px + t / 2, py + t / 2, t * 0.7)
      wg.addColorStop(0, dark ? 'rgba(120,150,180,0.06)' : 'rgba(255,255,255,0.05)')
      wg.addColorStop(1, 'rgba(0,0,0,0.04)')
      x.fillStyle = wg
      x.fillRect(px, py, t, t)
      x.restore()
    }
  }
  // grout
  x.strokeStyle = '#0a0f15'
  x.lineWidth = 3
  for (let i = 0; i <= N; i += 1) {
    x.beginPath(); x.moveTo(i * t, 0); x.lineTo(i * t, S); x.stroke()
    x.beginPath(); x.moveTo(0, i * t); x.lineTo(S, i * t); x.stroke()
  }
  return finish(c)
}

export function parquet(base = [74, 49, 34]) {
  const S = 1024
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(base[0] * 31 + 7)
  const P = 4
  const t = S / P
  for (let j = 0; j < P; j += 1) {
    for (let i = 0; i < P; i += 1) {
      const px = i * t
      const py = j * t
      const horizontal = (i + j) % 2 === 0
      x.fillStyle = '#1b120c'
      x.fillRect(px, py, t, t)
      const strips = 4
      for (let s = 0; s < strips; s += 1) {
        const f = 0.82 + r() * 0.36
        const col = `rgb(${Math.round(base[0] * f)},${Math.round(base[1] * f)},${Math.round(base[2] * f)})`
        let sx, sy, sw, sh
        if (horizontal) { sx = px + 2; sy = py + s * (t / strips) + 1; sw = t - 4; sh = t / strips - 2 }
        else { sx = px + s * (t / strips) + 1; sy = py + 2; sw = t / strips - 2; sh = t - 4 }
        const g = horizontal ? x.createLinearGradient(sx, sy, sx, sy + sh) : x.createLinearGradient(sx, sy, sx + sw, sy)
        g.addColorStop(0, col)
        g.addColorStop(1, shade(col, 0.86))
        x.fillStyle = g
        x.fillRect(sx, sy, sw, sh)
        // grain
        x.strokeStyle = `rgba(20,10,5,${0.12 + r() * 0.12})`
        x.lineWidth = 1
        for (let k = 0; k < 4; k += 1) {
          x.beginPath()
          if (horizontal) {
            const gy = sy + r() * sh
            x.moveTo(sx, gy)
            x.bezierCurveTo(sx + sw * 0.3, gy + (r() - 0.5) * 5, sx + sw * 0.6, gy + (r() - 0.5) * 5, sx + sw, gy + (r() - 0.5) * 3)
          } else {
            const gx = sx + r() * sw
            x.moveTo(gx, sy)
            x.bezierCurveTo(gx + (r() - 0.5) * 5, sy + sh * 0.3, gx + (r() - 0.5) * 5, sy + sh * 0.6, gx + (r() - 0.5) * 3, sy + sh)
          }
          x.stroke()
        }
      }
    }
  }
  return finish(c)
}

export function flagstone() {
  const S = 1024
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(1926)
  x.fillStyle = '#141c18'
  x.fillRect(0, 0, S, S)
  const N = 4
  const t = S / N
  for (let j = 0; j < N; j += 1) {
    for (let i = 0; i < N; i += 1) {
      const inset = 5 + r() * 5
      const px = i * t + inset
      const py = j * t + inset
      const w = t - inset * 2
      const h = t - inset * 2
      const f = 0.82 + r() * 0.32
      const g = x.createLinearGradient(px, py, px + w, py + h)
      g.addColorStop(0, `rgb(${Math.round(88 * f)},${Math.round(96 * f)},${Math.round(90 * f)})`)
      g.addColorStop(1, `rgb(${Math.round(62 * f)},${Math.round(70 * f)},${Math.round(66 * f)})`)
      x.fillStyle = g
      x.beginPath()
      const rd = 10
      x.roundRect(px, py, w, h, rd)
      x.fill()
      // mottling
      for (let k = 0; k < 26; k += 1) {
        x.fillStyle = r() > 0.5 ? 'rgba(180,190,180,0.04)' : 'rgba(10,20,15,0.07)'
        x.beginPath()
        x.ellipse(px + r() * w, py + r() * h, 6 + r() * 30, 4 + r() * 18, r() * 3, 0, Math.PI * 2)
        x.fill()
      }
      // moss creeping at the joint
      for (let k = 0; k < 7; k += 1) {
        const side = Math.floor(r() * 4)
        const mx = side === 0 ? px + 2 : side === 1 ? px + w - 2 : px + r() * w
        const my = side === 2 ? py + 2 : side === 3 ? py + h - 2 : py + r() * h
        x.fillStyle = `rgba(${52 + Math.round(r() * 24)},${92 + Math.round(r() * 30)},${62 + Math.round(r() * 20)},${0.28 + r() * 0.3})`
        x.beginPath()
        x.ellipse(mx, my, 5 + r() * 14, 3 + r() * 8, r() * 3, 0, Math.PI * 2)
        x.fill()
      }
    }
  }
  return finish(c)
}

// ── Walls ────────────────────────────────────────────────────────────────
export function ashlar() {
  const S = 512
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(1897)
  x.fillStyle = '#121821'
  x.fillRect(0, 0, S, S)
  const rows = 4
  const rh = S / rows
  for (let j = 0; j < rows; j += 1) {
    const off = j % 2 === 0 ? 0 : rh
    for (let i = -1; i < 4; i += 1) {
      const bw = rh * 1.35
      const px = i * bw + off + 2
      const py = j * rh + 2
      const w = bw - 4
      const h = rh - 4
      const f = 0.8 + r() * 0.36
      const g = x.createLinearGradient(px, py, px, py + h)
      g.addColorStop(0, `rgb(${Math.round(88 * f)},${Math.round(100 * f)},${Math.round(116 * f)})`)
      g.addColorStop(1, `rgb(${Math.round(62 * f)},${Math.round(73 * f)},${Math.round(88 * f)})`)
      x.fillStyle = g
      x.fillRect(px, py, w, h)
      // chisel texture
      for (let k = 0; k < 16; k += 1) {
        x.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.03)' : 'rgba(0,0,0,0.10)'
        x.fillRect(px + r() * w, py + r() * h, 3 + r() * 14, 1 + r() * 2)
      }
      // top highlight edge
      x.fillStyle = 'rgba(200,215,230,0.07)'
      x.fillRect(px, py, w, 2)
      // damp stains
      if (r() > 0.55) {
        x.fillStyle = `rgba(18,26,34,${0.1 + r() * 0.16})`
        x.fillRect(px + r() * w * 0.6, py + r() * h * 0.4, 20 + r() * 50, 30 + r() * 50)
      }
    }
  }
  return finish(c)
}

export function woodPanels() {
  const S = 1024
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(1903)
  const base = [58, 42, 32]
  x.fillStyle = '#2c1f17'
  x.fillRect(0, 0, S, S)
  // grain
  for (let i = 0; i < 260; i += 1) {
    x.strokeStyle = `rgba(${r() > 0.5 ? '255,225,190' : '10,6,4'},${0.03 + r() * 0.07})`
    x.lineWidth = 1
    const gx = r() * S
    x.beginPath()
    x.moveTo(gx, 0)
    x.bezierCurveTo(gx + (r() - 0.5) * 22, S * 0.33, gx + (r() - 0.5) * 22, S * 0.66, gx + (r() - 0.5) * 12, S)
    x.stroke()
  }
  // 2 × 2 raised panels
  const cells = 2
  const t = S / cells
  for (let j = 0; j < cells; j += 1) {
    for (let i = 0; i < cells; i += 1) {
      const px = i * t + 30
      const py = j * t + 30
      const w = t - 60
      const h = t - 60
      x.fillStyle = `rgba(${base[0] + 10},${base[1] + 8},${base[2] + 6},0.95)`
      x.fillRect(px, py, w, h)
      // bevel: light top/left, dark bottom/right
      x.fillStyle = 'rgba(255,220,180,0.12)'
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + w, py); x.lineTo(px + w - 16, py + 16); x.lineTo(px + 16, py + 16); x.closePath(); x.fill()
      x.fillStyle = 'rgba(0,0,0,0.32)'
      x.beginPath(); x.moveTo(px, py + h); x.lineTo(px + w, py + h); x.lineTo(px + w - 16, py + h - 16); x.lineTo(px + 16, py + h - 16); x.closePath(); x.fill()
      x.fillStyle = 'rgba(255,220,180,0.07)'
      x.beginPath(); x.moveTo(px, py); x.lineTo(px + 16, py + 16); x.lineTo(px + 16, py + h - 16); x.lineTo(px, py + h); x.closePath(); x.fill()
      x.fillStyle = 'rgba(0,0,0,0.22)'
      x.beginPath(); x.moveTo(px + w, py); x.lineTo(px + w - 16, py + 16); x.lineTo(px + w - 16, py + h - 16); x.lineTo(px + w, py + h); x.closePath(); x.fill()
      // inner panel edge
      x.strokeStyle = 'rgba(12,8,5,0.55)'
      x.lineWidth = 2
      x.strokeRect(px + 16, py + 16, w - 32, h - 32)
    }
  }
  // stiles
  x.strokeStyle = 'rgba(8,5,3,0.6)'
  x.lineWidth = 3
  for (let i = 0; i <= cells; i += 1) {
    x.beginPath(); x.moveTo(i * t, 0); x.lineTo(i * t, S); x.stroke()
    x.beginPath(); x.moveTo(0, i * t); x.lineTo(S, i * t); x.stroke()
  }
  return finish(c)
}

export function plaster() {
  const S = 512
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(57)
  x.fillStyle = '#56616e'
  x.fillRect(0, 0, S, S)
  for (let i = 0; i < 240; i += 1) {
    x.fillStyle = r() > 0.5 ? 'rgba(255,255,255,0.022)' : 'rgba(0,0,0,0.06)'
    x.beginPath()
    x.ellipse(r() * S, r() * S, 12 + r() * 46, 8 + r() * 30, r() * 3, 0, Math.PI * 2)
    x.fill()
  }
  return finish(c)
}

// ── Rugs & mosaic ────────────────────────────────────────────────────────
export function rugTexture({ field = '#5a1f26', border = '#1e3f3c', accent = '#c98b3e', ink = '#0e1b1d', seed = 3 } = {}) {
  const W = 1024
  const H = 640
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(seed * 97 + 13)
  x.fillStyle = field
  x.fillRect(0, 0, W, H)
  // borders
  const B = 64
  x.fillStyle = border
  x.fillRect(0, 0, W, B); x.fillRect(0, H - B, W, B); x.fillRect(0, 0, B, H); x.fillRect(W - B, 0, B, H)
  // border motif
  x.strokeStyle = accent
  x.lineWidth = 4
  x.strokeRect(B * 0.45, B * 0.45, W - B * 0.9, H - B * 0.9)
  x.fillStyle = accent
  for (let i = B + 26; i < W - B; i += 46) {
    for (const y of [B * 0.5, H - B * 0.5]) {
      x.beginPath()
      x.moveTo(i, y - 12); x.lineTo(i + 12, y); x.lineTo(i, y + 12); x.lineTo(i - 12, y); x.closePath(); x.fill()
    }
  }
  for (let j = B + 26; j < H - B; j += 46) {
    for (const px of [B * 0.5, W - B * 0.5]) {
      x.beginPath()
      x.moveTo(px, j - 12); x.lineTo(px + 12, j); x.lineTo(px, j + 12); x.lineTo(px - 12, j); x.closePath(); x.fill()
    }
  }
  // inner frame
  x.strokeStyle = ink
  x.lineWidth = 6
  x.strokeRect(B + 8, B + 8, W - B * 2 - 16, H - B * 2 - 16)
  // field lattice
  x.save()
  x.beginPath(); x.rect(B + 14, B + 14, W - B * 2 - 28, H - B * 2 - 28); x.clip()
  const step = 64
  for (let gy = B; gy < H; gy += step) {
    for (let gx = B; gx < W; gx += step * 1.6) {
      const ox = (Math.round(gy / step) % 2) * step * 0.8
      x.strokeStyle = 'rgba(232,155,74,0.2)'
      x.lineWidth = 2
      x.beginPath()
      x.moveTo(gx + ox, gy - 20); x.lineTo(gx + ox + 22, gy); x.lineTo(gx + ox, gy + 20); x.lineTo(gx + ox - 22, gy); x.closePath()
      x.stroke()
      x.fillStyle = 'rgba(58,125,116,0.5)'
      x.beginPath()
      x.moveTo(gx + ox, gy - 7); x.lineTo(gx + ox + 8, gy); x.lineTo(gx + ox, gy + 7); x.lineTo(gx + ox - 8, gy); x.closePath()
      x.fill()
    }
  }
  // central medallion
  const cx = W / 2
  const cy = H / 2
  for (let k = 4; k >= 1; k -= 1) {
    x.fillStyle = k % 2 === 0 ? border : field
    x.strokeStyle = accent
    x.lineWidth = 3
    x.beginPath()
    const rx = 40 + k * 46
    const ry = 26 + k * 30
    x.moveTo(cx, cy - ry); x.quadraticCurveTo(cx + rx * 0.5, cy - ry * 0.4, cx + rx, cy); x.quadraticCurveTo(cx + rx * 0.5, cy + ry * 0.4, cx, cy + ry)
    x.quadraticCurveTo(cx - rx * 0.5, cy + ry * 0.4, cx - rx, cy); x.quadraticCurveTo(cx - rx * 0.5, cy - ry * 0.4, cx, cy - ry)
    x.closePath(); x.fill(); x.stroke()
  }
  x.fillStyle = accent
  x.beginPath(); x.arc(cx, cy, 14, 0, Math.PI * 2); x.fill()
  x.restore()
  // wear
  for (let i = 0; i < 700; i += 1) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,240,220' : '0,0,0'},${0.018 + r() * 0.03})`
    x.fillRect(r() * W, r() * H, 2 + r() * 4, 1 + r() * 2)
  }
  const t = finish(c)
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

export function mosaic() {
  const S = 512
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const r = rng(2929)
  x.fillStyle = '#1a211f'
  x.fillRect(0, 0, S, S)
  const cols = ['#c98b3e', '#3a7d74', '#c6cdd2', '#7a3b30', '#2f4350', '#b9b29e']
  const N = 16
  const t = S / N
  for (let j = 0; j < N; j += 1) {
    for (let i = 0; i < N; i += 1) {
      const ring = Math.max(Math.abs(i - 7.5), Math.abs(j - 7.5))
      const band = Math.floor(ring) % 3
      const col = band === 0 ? cols[0] : band === 1 ? cols[1] : cols[2 + Math.floor(r() * 3)]
      x.fillStyle = shade(col, 0.8 + r() * 0.36)
      x.fillRect(i * t + 2, j * t + 2, t - 4, t - 4)
    }
  }
  return finish(c)
}

// ── Glazing, sky, paper ──────────────────────────────────────────────────
export function moonWindow() {
  const W = 512
  const H = 1024
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(1911)
  const g = x.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#0a1424')
  g.addColorStop(0.55, '#1d3350')
  g.addColorStop(0.8, '#3c5a78')
  g.addColorStop(1, '#16222f')
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  // stars
  for (let i = 0; i < 90; i += 1) {
    x.fillStyle = `rgba(220,232,248,${0.3 + r() * 0.6})`
    x.fillRect(r() * W, r() * H * 0.6, 1.5, 1.5)
  }
  // moon
  const mx = W * 0.6
  const my = H * 0.28
  const halo = x.createRadialGradient(mx, my, 10, mx, my, 190)
  halo.addColorStop(0, 'rgba(200,222,250,0.65)')
  halo.addColorStop(0.35, 'rgba(140,175,220,0.22)')
  halo.addColorStop(1, 'rgba(60,90,140,0)')
  x.fillStyle = halo
  x.fillRect(0, 0, W, H)
  x.fillStyle = '#e6eef8'
  x.beginPath(); x.arc(mx, my, 54, 0, Math.PI * 2); x.fill()
  x.fillStyle = 'rgba(150,170,195,0.4)'
  ;[[-18, -12, 12], [14, 8, 16], [-4, 22, 9], [22, -20, 7]].forEach(([dx, dy, rr]) => {
    x.beginPath(); x.arc(mx + dx, my + dy, rr, 0, Math.PI * 2); x.fill()
  })
  // silhouetted trees & far bank
  x.fillStyle = '#060b12'
  x.beginPath()
  x.moveTo(0, H)
  x.lineTo(0, H * 0.74)
  for (let i = 0; i <= 26; i += 1) {
    const px = (i / 26) * W
    const h = H * (0.68 + r() * 0.14)
    x.lineTo(px, h)
  }
  x.lineTo(W, H)
  x.closePath()
  x.fill()
  // interlocking tree crowns
  for (let i = 0; i < 14; i += 1) {
    const px = r() * W
    const py = H * (0.7 + r() * 0.1)
    const rr = 26 + r() * 44
    x.beginPath(); x.arc(px, py, rr, 0, Math.PI * 2); x.fill()
  }
  // leading
  x.strokeStyle = 'rgba(4,7,11,0.92)'
  x.lineWidth = 7
  for (let i = -8; i <= 16; i += 1) {
    x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 + H, H); x.stroke()
    x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64 - H, H); x.stroke()
  }
  return finish(c)
}

export function nightSky() {
  const W = 2048
  const H = 1024
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(2026)
  const g = x.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#050a14')
  g.addColorStop(0.55, '#12233a')
  g.addColorStop(0.85, '#27405c')
  g.addColorStop(1, '#0b121b')
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  // milky way band
  const mw = x.createLinearGradient(0, H * 0.1, W, H * 0.5)
  mw.addColorStop(0, 'rgba(120,150,200,0)')
  mw.addColorStop(0.45, 'rgba(140,170,215,0.13)')
  mw.addColorStop(1, 'rgba(120,150,200,0)')
  x.fillStyle = mw
  x.fillRect(0, 0, W, H * 0.7)
  for (let i = 0; i < 520; i += 1) {
    const s = r() > 0.93 ? 2.4 : 1.4
    x.fillStyle = `rgba(${215 + Math.round(r() * 40)},${225 + Math.round(r() * 30)},${245},${0.25 + r() * 0.7})`
    x.fillRect(r() * W, r() * H * 0.72, s, s)
  }
  // moon
  const mx = W * 0.34
  const my = H * 0.3
  const halo = x.createRadialGradient(mx, my, 20, mx, my, 330)
  halo.addColorStop(0, 'rgba(205,225,252,0.8)')
  halo.addColorStop(0.3, 'rgba(130,165,215,0.3)')
  halo.addColorStop(1, 'rgba(50,80,130,0)')
  x.fillStyle = halo
  x.fillRect(0, 0, W, H)
  x.fillStyle = '#eef3fb'
  x.beginPath(); x.arc(mx, my, 84, 0, Math.PI * 2); x.fill()
  x.fillStyle = 'rgba(150,170,198,0.45)'
  ;[[-26, -18, 18], [20, 12, 24], [-6, 34, 13], [34, -30, 10]].forEach(([dx, dy, rr]) => {
    x.beginPath(); x.arc(mx + dx, my + dy, rr, 0, Math.PI * 2); x.fill()
  })
  // tree line
  x.fillStyle = '#05090f'
  x.beginPath()
  x.moveTo(0, H)
  x.lineTo(0, H * 0.8)
  for (let i = 0; i <= 80; i += 1) {
    x.lineTo((i / 80) * W, H * (0.76 + r() * 0.09))
  }
  x.lineTo(W, H)
  x.closePath()
  x.fill()
  for (let i = 0; i < 46; i += 1) {
    const px = r() * W
    const py = H * (0.8 + r() * 0.08)
    x.beginPath(); x.arc(px, py, 28 + r() * 56, 0, Math.PI * 2); x.fill()
  }
  return finish(c)
}

export function mapSheet() {
  const W = 1024
  const H = 640
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(1903)
  x.fillStyle = '#0f2329'
  x.fillRect(0, 0, W, H)
  // linen weave
  for (let i = 0; i < 900; i += 1) {
    x.fillStyle = `rgba(${r() > 0.5 ? '255,235,200' : '0,0,0'},${0.02 + r() * 0.03})`
    x.fillRect(r() * W, r() * H, 12, 1)
  }
  // grid
  x.strokeStyle = 'rgba(232,155,74,0.13)'
  x.lineWidth = 1
  for (let gx = 32; gx < W; gx += 64) { x.beginPath(); x.moveTo(gx, 0); x.lineTo(gx, H); x.stroke() }
  for (let gy = 32; gy < H; gy += 64) { x.beginPath(); x.moveTo(0, gy); x.lineTo(W, gy); x.stroke() }
  // land contours
  x.strokeStyle = 'rgba(232,155,74,0.42)'
  x.lineWidth = 2
  const cx = 300
  const cy = 330
  for (let k = 1; k <= 6; k += 1) {
    x.beginPath()
    for (let a = 0; a <= 40; a += 1) {
      const th = (a / 40) * Math.PI * 2
      const rad = k * 34 + Math.sin(th * 3 + k) * 16 + Math.sin(th * 5 + 1) * 7
      const px = cx + Math.cos(th) * rad * 1.25
      const py = cy + Math.sin(th) * rad * 0.85
      if (a === 0) x.moveTo(px, py); else x.lineTo(px, py)
    }
    x.closePath(); x.stroke()
  }
  // stream
  x.strokeStyle = '#5aa89c'
  x.lineWidth = 4
  x.beginPath()
  x.moveTo(60, 560)
  x.bezierCurveTo(240, 520, 200, 420, 380, 400)
  x.bezierCurveTo(520, 384, 600, 300, 780, 250)
  x.bezierCurveTo(860, 226, 920, 200, 1000, 130)
  x.stroke()
  // house block + enfilade rooms
  x.fillStyle = 'rgba(232,155,74,0.9)'
  const hx = 520
  const hy = 300
  for (let i = 0; i < 4; i += 1) {
    x.strokeStyle = '#e89b4a'
    x.lineWidth = 3
    x.strokeRect(hx + i * 52, hy, 46, 62)
  }
  x.fillStyle = '#e89b4a'
  x.font = '600 18px monospace'
  x.fillText('RAVENSWOOD', 520, 286)
  x.font = '400 13px monospace'
  x.fillText('1903 · SURVEY OF THE ESTATE', 520, 388)
  // disputed east passage
  x.setLineDash([8, 6])
  x.strokeStyle = '#d8535a'
  x.lineWidth = 3
  x.beginPath()
  x.moveTo(hx + 4 * 52, hy + 31)
  x.lineTo(hx + 4 * 52 + 180, hy + 31)
  x.stroke()
  x.setLineDash([])
  x.fillStyle = '#d8535a'
  x.font = '400 13px monospace'
  x.fillText('passage? +9 ft', hx + 4 * 52 + 30, hy + 20)
  // compass rose
  const rx = 880
  const ry = 120
  x.strokeStyle = '#e89b4a'
  x.lineWidth = 2
  x.beginPath(); x.arc(rx, ry, 46, 0, Math.PI * 2); x.stroke()
  x.beginPath(); x.arc(rx, ry, 32, 0, Math.PI * 2); x.stroke()
  for (let k = 0; k < 4; k += 1) {
    const a = (k * Math.PI) / 2
    x.beginPath()
    x.moveTo(rx + Math.cos(a) * 58, ry + Math.sin(a) * 58)
    x.lineTo(rx + Math.cos(a + 0.5) * 14, ry + Math.sin(a + 0.5) * 14)
    x.lineTo(rx + Math.cos(a - 0.5) * 14, ry + Math.sin(a - 0.5) * 14)
    x.closePath(); x.fillStyle = 'rgba(232,155,74,0.85)'; x.fill()
  }
  x.fillStyle = '#e89b4a'
  x.font = '600 16px monospace'
  x.fillText('N', rx - 6, ry - 66)
  // border
  x.strokeStyle = 'rgba(232,155,74,0.5)'
  x.lineWidth = 3
  x.strokeRect(16, 16, W - 32, H - 32)
  const t = finish(c)
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

export function globeTexture() {
  const W = 512
  const H = 256
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(1703)
  const g = x.createLinearGradient(0, 0, 0, H)
  g.addColorStop(0, '#16303f')
  g.addColorStop(0.5, '#22485a')
  g.addColorStop(1, '#16303f')
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  // continents
  const blobs = [[90, 110, 60, 42], [140, 140, 38, 30], [270, 100, 44, 32], [310, 130, 30, 36], [420, 160, 46, 26], [60, 190, 30, 20], [380, 80, 28, 20]]
  blobs.forEach(([bx, by, bw, bh]) => {
    x.fillStyle = '#5f6f4e'
    for (let k = 0; k < 7; k += 1) {
      x.beginPath()
      x.ellipse(bx + (r() - 0.5) * bw, by + (r() - 0.5) * bh, bw * 0.5, bh * 0.55, r() * 3, 0, Math.PI * 2)
      x.fill()
    }
  })
  x.strokeStyle = 'rgba(232,155,74,0.22)'
  x.lineWidth = 1
  for (let i = 1; i < 6; i += 1) { x.beginPath(); x.moveTo(0, (i * H) / 6); x.lineTo(W, (i * H) / 6); x.stroke() }
  for (let i = 1; i < 12; i += 1) { x.beginPath(); x.moveTo((i * W) / 12, 0); x.lineTo((i * W) / 12, H); x.stroke() }
  return finish(c)
}

export function portraitTexture(seed = 1) {
  const W = 384
  const H = 512
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const r = rng(seed * 131 + 5)
  const g = x.createRadialGradient(W * 0.45, H * 0.35, 20, W * 0.5, H * 0.5, W * 0.9)
  g.addColorStop(0, '#3a342c')
  g.addColorStop(0.6, '#17181a')
  g.addColorStop(1, '#0a0c0e')
  x.fillStyle = g
  x.fillRect(0, 0, W, H)
  // drapery backdrop
  x.fillStyle = 'rgba(120,50,44,0.22)'
  x.beginPath()
  x.moveTo(W * (0.55 + r() * 0.1), 0)
  x.bezierCurveTo(W * 0.95, H * 0.3, W * 0.7, H * 0.7, W, H)
  x.lineTo(W, 0); x.closePath(); x.fill()
  // shoulders / coat
  x.fillStyle = '#101214'
  x.beginPath()
  x.moveTo(W * 0.08, H)
  x.quadraticCurveTo(W * 0.16, H * 0.66, W * 0.36, H * 0.58)
  x.lineTo(W * 0.64, H * 0.58)
  x.quadraticCurveTo(W * 0.84, H * 0.66, W * 0.92, H)
  x.closePath(); x.fill()
  // collar highlight
  x.fillStyle = 'rgba(214,200,170,0.5)'
  x.beginPath(); x.moveTo(W * 0.44, H * 0.58); x.lineTo(W * 0.5, H * 0.72); x.lineTo(W * 0.56, H * 0.58); x.closePath(); x.fill()
  // head
  const hx = W * 0.5
  const hy = H * 0.4
  x.fillStyle = '#8a7458'
  x.beginPath(); x.ellipse(hx, hy, W * 0.135, H * 0.125, 0, 0, Math.PI * 2); x.fill()
  // shadow half
  x.fillStyle = 'rgba(20,14,10,0.5)'
  x.beginPath(); x.ellipse(hx + 18, hy + 6, W * 0.12, H * 0.12, 0, -Math.PI * 0.5, Math.PI * 0.5); x.fill()
  // rim light
  x.strokeStyle = 'rgba(240,205,150,0.6)'
  x.lineWidth = 4
  x.beginPath(); x.ellipse(hx, hy, W * 0.13, H * 0.12, 0, Math.PI * 0.85, Math.PI * 1.45); x.stroke()
  // hair / cap
  x.fillStyle = '#1a1512'
  x.beginPath(); x.ellipse(hx, hy - H * 0.105, W * 0.145, H * 0.06, 0, Math.PI, Math.PI * 2); x.fill()
  // glint of eyes
  x.fillStyle = 'rgba(220,200,170,0.5)'
  x.fillRect(hx - 26, hy - 6, 10, 3); x.fillRect(hx + 12, hy - 6, 10, 3)
  // craquelure
  for (let i = 0; i < 70; i += 1) {
    x.strokeStyle = `rgba(0,0,0,${0.06 + r() * 0.08})`
    x.lineWidth = 0.8
    x.beginPath(); const sx = r() * W; const sy = r() * H
    x.moveTo(sx, sy); x.lineTo(sx + (r() - 0.5) * 30, sy + (r() - 0.5) * 30); x.stroke()
  }
  const t = finish(c)
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping
  return t
}

// ── Sprites & helpers ────────────────────────────────────────────────────
export function haloSprite() {
  const S = 128
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const g = x.createRadialGradient(S / 2, S / 2, 2, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.18, 'rgba(255,240,215,0.75)')
  g.addColorStop(0.45, 'rgba(255,200,140,0.24)')
  g.addColorStop(1, 'rgba(255,170,90,0)')
  x.fillStyle = g
  x.fillRect(0, 0, S, S)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}

export function moteSprite() {
  const S = 64
  const c = mkCanvas(S, S)
  const x = c.getContext('2d')
  const g = x.createRadialGradient(S / 2, S / 2, 1, S / 2, S / 2, S / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.5)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  x.fillStyle = g
  x.fillRect(0, 0, S, S)
  return new THREE.CanvasTexture(c)
}

export function beamTexture() {
  const W = 128
  const H = 256
  const c = mkCanvas(W, H)
  const x = c.getContext('2d')
  const img = x.createImageData(W, H)
  for (let j = 0; j < H; j += 1) {
    for (let i = 0; i < W; i += 1) {
      const u = i / (W - 1)
      const v = j / (H - 1)
      const across = Math.pow(Math.sin(Math.PI * u), 2.2)
      const along = Math.pow(1 - v, 1.5) * (0.35 + 0.65 * Math.sin(Math.min(1, v * 4) * Math.PI * 0.5))
      const a = Math.max(0, Math.min(1, across * along))
      const k = (j * W + i) * 4
      img.data[k] = 255; img.data[k + 1] = 255; img.data[k + 2] = 255; img.data[k + 3] = Math.round(a * 255)
    }
  }
  x.putImageData(img, 0, 0)
  const t = new THREE.CanvasTexture(c)
  t.colorSpace = THREE.SRGBColorSpace
  return t
}
