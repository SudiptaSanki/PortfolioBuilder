// Helix 6 — procedural Canvas 2D plate artwork.
// One deterministic drawing routine per project motif, used both for the Three.js
// plate textures and for the DOM thumbnails (PlateArt.vue). Zero external images.
//
// Design space is 960 × 600 and scaled to whatever canvas size is requested.

const DW = 960
const DH = 600

function rr(c, x, y, w, h, r) {
  const rad = Math.min(r, w / 2, h / 2)
  c.beginPath()
  c.moveTo(x + rad, y)
  c.arcTo(x + w, y, x + w, y + h, rad)
  c.arcTo(x + w, y + h, x, y + h, rad)
  c.arcTo(x, y + h, x, y, rad)
  c.arcTo(x, y, x + w, y, rad)
  c.closePath()
}

function dotGrid(c, ink, alpha = 0.07) {
  c.save()
  c.fillStyle = ink
  c.globalAlpha = alpha
  for (let y = 30; y < DH; y += 36) {
    for (let x = 30; x < DW; x += 36) {
      c.beginPath()
      c.arc(x, y, 1.35, 0, Math.PI * 2)
      c.fill()
    }
  }
  c.restore()
}

function glow(c, x, y, r, color, alpha = 0.5) {
  const g = c.createRadialGradient(x, y, 2, x, y, r)
  g.addColorStop(0, color)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  c.save()
  c.globalAlpha = alpha
  c.fillStyle = g
  c.fillRect(x - r, y - r, r * 2, r * 2)
  c.restore()
}

const MOTIFS = {
  aperture(c, a) {
    glow(c, 700, 170, 440, 'rgba(160,205,255,1)', 0.62)
    dotGrid(c, '#FFFFFF', 0.10)
    const cx = 648
    const cy = 278
    const R = 166
    // orbit rings
    ;[
      [250, 0.22, 2],
      [298, 0.15, 2],
      [346, 0.09, 2],
    ].forEach(([r, al, lw]) => {
      c.beginPath()
      c.arc(cx, cy, r, 0, Math.PI * 2)
      c.strokeStyle = `rgba(255,255,255,${al})`
      c.lineWidth = lw
      c.stroke()
    })
    // dashed inner orbit
    c.save()
    c.setLineDash([2, 12])
    c.beginPath()
    c.arc(cx, cy, 222, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(156,200,255,.65)'
    c.lineWidth = 2.5
    c.stroke()
    c.restore()
    // crosshair
    c.strokeStyle = 'rgba(255,255,255,.34)'
    c.lineWidth = 1.5
    c.beginPath()
    c.moveTo(cx - R - 82, cy)
    c.lineTo(cx + R + 82, cy)
    c.moveTo(cx, cy - R - 70)
    c.lineTo(cx, cy + R + 70)
    c.stroke()
    ;[cx - R - 82, cx + R + 82].forEach((x) => {
      c.beginPath()
      c.moveTo(x, cy - 8)
      c.lineTo(x, cy + 8)
      c.stroke()
    })
    // lens
    const g = c.createRadialGradient(cx - 46, cy - 54, 8, cx, cy, R)
    g.addColorStop(0, 'rgba(255,255,255,.86)')
    g.addColorStop(0.45, 'rgba(178,212,255,.46)')
    g.addColorStop(1, 'rgba(20,54,160,.42)')
    c.beginPath()
    c.arc(cx, cy, R, 0, Math.PI * 2)
    c.fillStyle = g
    c.fill()
    c.strokeStyle = 'rgba(255,255,255,.9)'
    c.lineWidth = 3
    c.stroke()
    // aperture blades (three offset rings)
    ;[60, 102, 144].forEach((r, i) => {
      c.beginPath()
      c.arc(cx - i * 7, cy + i * 4, r, -0.3, Math.PI * 1.18)
      c.strokeStyle = `rgba(255,255,255,${0.5 - i * 0.11})`
      c.lineWidth = i === 1 ? 2 : 3
      c.stroke()
    })
    // specular sweep
    c.beginPath()
    c.arc(cx, cy, R - 18, -2.62, -1.52)
    c.strokeStyle = 'rgba(255,255,255,.82)'
    c.lineWidth = 5
    c.lineCap = 'round'
    c.stroke()
    // signal dot
    glow(c, 530, 172, 66, 'rgba(43,211,162,1)', 0.65)
    c.beginPath()
    c.arc(530, 172, 22, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(43,211,162,.55)'
    c.lineWidth = 2
    c.stroke()
    c.beginPath()
    c.arc(530, 172, 11, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
  },

  arc(c, a) {
    dotGrid(c, a.ink, 0.08)
    // floor shadow
    c.save()
    c.translate(420, 492)
    c.scale(1, 0.2)
    const sg = c.createRadialGradient(0, 0, 10, 0, 0, 280)
    sg.addColorStop(0, 'rgba(24,32,42,.34)')
    sg.addColorStop(1, 'rgba(24,32,42,0)')
    c.fillStyle = sg
    c.beginPath()
    c.arc(0, 0, 280, 0, Math.PI * 2)
    c.fill()
    c.restore()
    // dimension guide
    c.strokeStyle = 'rgba(24,32,42,.22)'
    c.lineWidth = 1.5
    c.beginPath()
    c.moveTo(880, 168)
    c.lineTo(880, 512)
    c.stroke()
    for (let y = 188; y < 512; y += 54) {
      c.beginPath()
      c.moveTo(870, y)
      c.lineTo(890, y)
      c.stroke()
    }
    // cantilever blade
    c.lineCap = 'round'
    c.lineJoin = 'round'
    const blade = () => {
      c.beginPath()
      c.moveTo(122, 470)
      c.bezierCurveTo(122, 312, 288, 190, 516, 170)
      c.lineTo(846, 170)
    }
    blade()
    c.strokeStyle = a.ink
    c.lineWidth = 18
    c.stroke()
    // cobalt echo
    c.save()
    c.translate(0, 20)
    c.scale(1, 1)
    c.restore()
    // top highlight
    c.save()
    c.translate(0, -5)
    blade()
    c.strokeStyle = 'rgba(255,255,255,.65)'
    c.lineWidth = 2.5
    c.stroke()
    c.restore()
    // foot
    rr(c, 88, 438, 92, 86, 18)
    c.fillStyle = a.ink
    c.fill()
    rr(c, 108, 452, 26, 12, 6)
    c.fillStyle = a.accent
    c.fill()
    // seat pad
    rr(c, 618, 124, 240, 46, 23)
    c.fillStyle = a.accent
    c.fill()
    c.strokeStyle = 'rgba(255,255,255,.55)'
    c.lineWidth = 2.5
    c.beginPath()
    c.moveTo(644, 136)
    c.lineTo(818, 136)
    c.stroke()
    // signal dot
    c.beginPath()
    c.arc(836, 208, 9, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    c.strokeStyle = 'rgba(14,165,122,.5)'
    c.lineWidth = 2
    c.beginPath()
    c.arc(836, 208, 20, 0, Math.PI * 2)
    c.stroke()
  },

  waves(c, a) {
    glow(c, 120, 560, 540, 'rgba(36,85,255,.9)', 0.5)
    dotGrid(c, '#FFFFFF', 0.07)
    // sound arcs travelling left
    ;[46, 82, 118, 154].forEach((r, i) => {
      c.beginPath()
      c.arc(592, 372, r, Math.PI - 0.44, Math.PI + 0.44)
      c.strokeStyle = `rgba(255,255,255,${0.42 - i * 0.08})`
      c.lineWidth = 3
      c.lineCap = 'round'
      c.stroke()
    })
    // phone case body
    const bg = c.createLinearGradient(600, 110, 830, 540)
    bg.addColorStop(0, '#2E3D50')
    bg.addColorStop(1, '#43586F')
    rr(c, 592, 112, 236, 432, 50)
    c.fillStyle = bg
    c.fill()
    c.strokeStyle = 'rgba(255,255,255,.28)'
    c.lineWidth = 2.5
    c.stroke()
    rr(c, 610, 130, 200, 396, 36)
    c.strokeStyle = 'rgba(255,255,255,.10)'
    c.lineWidth = 1.5
    c.stroke()
    // camera island
    rr(c, 618, 140, 96, 96, 26)
    c.fillStyle = '#161F2B'
    c.fill()
    c.strokeStyle = 'rgba(255,255,255,.16)'
    c.lineWidth = 1.5
    c.stroke()
    c.beginPath()
    c.arc(648, 170, 17, 0, Math.PI * 2)
    c.fillStyle = '#0C121B'
    c.fill()
    c.beginPath()
    c.arc(684, 206, 17, 0, Math.PI * 2)
    c.fill()
    c.beginPath()
    c.arc(686, 168, 6, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    // acoustic rings clipped to the case
    c.save()
    rr(c, 592, 112, 236, 432, 50)
    c.clip()
    ;[26, 56, 88, 122, 158, 196].forEach((r, i) => {
      c.beginPath()
      c.arc(712, 388, r, 0, Math.PI * 2)
      c.strokeStyle = `rgba(127,203,255,${0.62 - i * 0.085})`
      c.lineWidth = 2.5
      c.stroke()
    })
    const vg = c.createRadialGradient(712, 388, 0, 712, 388, 70)
    vg.addColorStop(0, 'rgba(43,211,162,.55)')
    vg.addColorStop(1, 'rgba(43,211,162,0)')
    c.fillStyle = vg
    c.fillRect(640, 316, 144, 144)
    c.restore()
    // vent dot
    c.beginPath()
    c.arc(712, 388, 9, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    c.strokeStyle = 'rgba(43,211,162,.5)'
    c.lineWidth = 2
    c.beginPath()
    c.arc(712, 388, 20, 0, Math.PI * 2)
    c.stroke()
  },

  glyph(c, a) {
    // hairline grid
    c.strokeStyle = 'rgba(24,32,42,.06)'
    c.lineWidth = 1
    for (let x = 60; x <= 900; x += 60) {
      c.beginPath()
      c.moveTo(x, 40)
      c.lineTo(x, 520)
      c.stroke()
    }
    dotGrid(c, a.ink, 0.06)
    // disc
    const dg = c.createLinearGradient(560, 110, 840, 400)
    dg.addColorStop(0, '#3B6BFF')
    dg.addColorStop(1, '#1C44D6')
    c.beginPath()
    c.arc(690, 250, 150, 0, Math.PI * 2)
    c.fillStyle = dg
    c.fill()
    c.beginPath()
    c.arc(660, 206, 44, 0, Math.PI * 2)
    c.fillStyle = 'rgba(255,255,255,.18)'
    c.fill()
    // giant V
    c.save()
    c.beginPath()
    c.moveTo(120, 118)
    c.lineTo(330, 500)
    c.lineTo(540, 118)
    c.strokeStyle = a.ink
    c.lineWidth = 96
    c.lineJoin = 'miter'
    c.lineCap = 'butt'
    c.stroke()
    c.restore()
    // horizon band cuts the letter
    const hg = c.createLinearGradient(0, 360, 0, 444)
    hg.addColorStop(0, '#E7EDF5')
    hg.addColorStop(1, '#D6E0EC')
    c.fillStyle = hg
    c.fillRect(60, 362, 660, 82)
    c.strokeStyle = a.accent
    c.lineWidth = 3
    c.beginPath()
    c.moveTo(60, 362)
    c.lineTo(720, 362)
    c.stroke()
    // registration mark
    c.strokeStyle = a.accent2
    c.lineWidth = 3
    c.beginPath()
    c.arc(806, 462, 17, 0, Math.PI * 2)
    c.moveTo(806, 430)
    c.lineTo(806, 494)
    c.moveTo(774, 462)
    c.lineTo(838, 462)
    c.stroke()
    c.beginPath()
    c.arc(806, 462, 5, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
  },

  panels(c, a) {
    dotGrid(c, a.ink, 0.07)
    // cables
    c.strokeStyle = 'rgba(24,32,42,.3)'
    c.lineWidth = 1.5
    ;[
      [300, 190],
      [486, 254],
      [520, 120],
      [790, 184],
    ].forEach(([x, y]) => {
      c.beginPath()
      c.moveTo(x, 0)
      c.lineTo(x, y)
      c.stroke()
    })
    // floor shadows
    c.save()
    c.translate(370, 470)
    c.scale(1, 0.16)
    const s1 = c.createRadialGradient(0, 0, 10, 0, 0, 190)
    s1.addColorStop(0, 'rgba(24,32,42,.28)')
    s1.addColorStop(1, 'rgba(24,32,42,0)')
    c.fillStyle = s1
    c.beginPath()
    c.arc(0, 0, 190, 0, Math.PI * 2)
    c.fill()
    c.restore()
    c.save()
    c.translate(655, 462)
    c.scale(1, 0.16)
    const s2 = c.createRadialGradient(0, 0, 10, 0, 0, 190)
    s2.addColorStop(0, 'rgba(24,32,42,.24)')
    s2.addColorStop(1, 'rgba(24,32,42,0)')
    c.fillStyle = s2
    c.beginPath()
    c.arc(0, 0, 190, 0, Math.PI * 2)
    c.fill()
    c.restore()
    // back pane (small, behind)
    c.beginPath()
    c.moveTo(392, 136)
    c.lineTo(590, 186)
    c.lineTo(590, 262)
    c.lineTo(392, 212)
    c.closePath()
    c.fillStyle = 'rgba(255,255,255,.34)'
    c.fill()
    c.strokeStyle = 'rgba(24,32,42,.22)'
    c.lineWidth = 2
    c.stroke()
    // right pane
    const pg = c.createLinearGradient(520, 120, 790, 452)
    pg.addColorStop(0, 'rgba(255,255,255,.78)')
    pg.addColorStop(1, 'rgba(200,224,240,.34)')
    c.beginPath()
    c.moveTo(520, 120)
    c.lineTo(790, 184)
    c.lineTo(790, 452)
    c.lineTo(520, 386)
    c.closePath()
    c.fillStyle = pg
    c.fill()
    c.strokeStyle = 'rgba(24,32,42,.38)'
    c.lineWidth = 2.5
    c.stroke()
    // cobalt refraction band inside right pane
    c.save()
    c.beginPath()
    c.moveTo(520, 120)
    c.lineTo(790, 184)
    c.lineTo(790, 452)
    c.lineTo(520, 386)
    c.closePath()
    c.clip()
    c.fillStyle = 'rgba(36,85,255,.20)'
    c.beginPath()
    c.moveTo(520, 292)
    c.lineTo(790, 190)
    c.lineTo(790, 256)
    c.lineTo(520, 366)
    c.closePath()
    c.fill()
    c.restore()
    // front-left pane
    const fg = c.createLinearGradient(250, 190, 486, 470)
    fg.addColorStop(0, 'rgba(255,255,255,.86)')
    fg.addColorStop(1, 'rgba(214,232,246,.52)')
    c.beginPath()
    c.moveTo(250, 190)
    c.lineTo(486, 254)
    c.lineTo(486, 470)
    c.lineTo(250, 404)
    c.closePath()
    c.fillStyle = fg
    c.fill()
    c.strokeStyle = a.accent
    c.lineWidth = 3
    c.stroke()
    // node on corner
    c.beginPath()
    c.arc(486, 254, 7, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    c.beginPath()
    c.arc(300, 190, 5, 0, Math.PI * 2)
    c.fillStyle = a.accent
    c.fill()
    c.beginPath()
    c.arc(520, 120, 5, 0, Math.PI * 2)
    c.fill()
  },

  bars(c, a) {
    glow(c, 820, 80, 420, 'rgba(160,200,255,.9)', 0.34)
    dotGrid(c, '#FFFFFF', 0.08)
    const heights = [70, 110, 86, 150, 196, 128, 240, 176, 92, 214, 262, 150, 118, 204, 238, 160, 98, 182, 230, 142, 88, 150, 112, 64]
    const base = 432
    c.strokeStyle = 'rgba(255,255,255,.32)'
    c.lineWidth = 1.5
    c.beginPath()
    c.moveTo(88, base + 2)
    c.lineTo(852, base + 2)
    c.stroke()
    heights.forEach((h, i) => {
      const x = 104 + i * 31.5
      rr(c, x, base - h, 14, h, 7)
      if (i % 5 === 1) c.fillStyle = a.accent2
      else if (i % 7 === 3) c.fillStyle = a.accent
      else c.fillStyle = 'rgba(255,255,255,.88)'
      c.fill()
    })
    // reflection strip
    const rg = c.createLinearGradient(0, base, 0, base + 44)
    rg.addColorStop(0, 'rgba(255,255,255,.12)')
    rg.addColorStop(1, 'rgba(255,255,255,0)')
    c.fillStyle = rg
    c.fillRect(96, base + 6, 764, 40)
    // dial
    const dx = 756
    const dy = 148
    c.beginPath()
    c.arc(dx, dy, 84, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(255,255,255,.58)'
    c.lineWidth = 3
    c.stroke()
    for (let k = 0; k < 24; k += 1) {
      const ang = (k / 24) * Math.PI * 2
      c.beginPath()
      c.moveTo(dx + Math.cos(ang) * 68, dy + Math.sin(ang) * 68)
      c.lineTo(dx + Math.cos(ang) * 78, dy + Math.sin(ang) * 78)
      c.strokeStyle = 'rgba(255,255,255,.36)'
      c.lineWidth = 2
      c.stroke()
    }
    c.beginPath()
    c.arc(dx, dy, 46, -Math.PI / 2, 0.95)
    c.strokeStyle = a.accent2
    c.lineWidth = 6
    c.lineCap = 'round'
    c.stroke()
    c.beginPath()
    c.arc(dx, dy, 6, 0, Math.PI * 2)
    c.fillStyle = '#FFFFFF'
    c.fill()
  },

  petals(c, a) {
    dotGrid(c, a.ink, 0.07)
    glow(c, 770, 150, 200, 'rgba(43,211,162,.9)', 0.4)
    // sun
    c.beginPath()
    c.arc(770, 150, 22, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    c.beginPath()
    c.arc(770, 150, 40, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(14,165,122,.45)'
    c.lineWidth = 2
    c.stroke()
    // ground
    c.strokeStyle = 'rgba(24,32,42,.26)'
    c.lineWidth = 2
    c.beginPath()
    c.moveTo(84, 522)
    c.lineTo(876, 522)
    c.stroke()
    // ridge
    rr(c, 356, 46, 368, 16, 8)
    c.fillStyle = a.ink
    c.fill()
    // petals fanning down from ridge centre
    const ox = 540
    const oy = 70
    const L = 336
    for (let k = 0; k < 9; k += 1) {
      const ang = (-78 + k * 19.5) * (Math.PI / 180)
      const dx = -Math.sin(ang)
      const dy = Math.cos(ang)
      const px = -dy
      const py = dx
      const tx = ox + dx * L
      const ty = oy + dy * L
      const c1x = ox + dx * L * 0.26 + px * 44
      const c1y = oy + dy * L * 0.26 + py * 44
      const m1x = ox + dx * L * 0.62 + px * 38
      const m1y = oy + dy * L * 0.62 + py * 38
      const c2x = ox + dx * L * 0.26 - px * 44
      const c2y = oy + dy * L * 0.26 - py * 44
      const m2x = ox + dx * L * 0.62 - px * 38
      const m2y = oy + dy * L * 0.62 - py * 38
      c.beginPath()
      c.moveTo(ox, oy)
      c.quadraticCurveTo(c1x, c1y, tx, ty)
      c.quadraticCurveTo(m2x, m2y, ox, oy)
      // mirror the wide side so each petal is a symmetric lens
      c.closePath()
      c.beginPath()
      c.moveTo(ox, oy)
      c.quadraticCurveTo(c1x, c1y, tx, ty)
      c.quadraticCurveTo(c2x, c2y, ox, oy)
      c.closePath()
      c.fillStyle = k % 2 === 0 ? 'rgba(255,255,255,.62)' : 'rgba(36,85,255,.16)'
      c.fill()
      c.strokeStyle = a.accent
      c.lineWidth = 2.5
      c.stroke()
      c.beginPath()
      c.moveTo(ox, oy)
      c.lineTo(tx, ty)
      c.strokeStyle = 'rgba(24,32,42,.22)'
      c.lineWidth = 1.25
      c.stroke()
      void m1x
      void m1y
    }
    c.beginPath()
    c.arc(ox, oy + 8, 8, 0, Math.PI * 2)
    c.fillStyle = a.accent
    c.fill()
  },

  orbit(c, a) {
    dotGrid(c, '#FFFFFF', 0.07)
    glow(c, 630, 280, 360, 'rgba(90,130,255,.9)', 0.34)
    // dashed flight path
    c.save()
    c.setLineDash([4, 11])
    c.strokeStyle = 'rgba(255,255,255,.4)'
    c.lineWidth = 2
    c.lineCap = 'round'
    c.beginPath()
    c.moveTo(70, 512)
    c.quadraticCurveTo(300, 470, 560, 300)
    c.stroke()
    c.restore()
    // orbit 1
    c.save()
    c.translate(630, 280)
    c.rotate(-0.38)
    c.beginPath()
    c.ellipse(0, 0, 300, 104, 0, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(127,160,255,.9)'
    c.lineWidth = 3
    c.stroke()
    ;[0.35, 2.7, 4.6].forEach((t, i) => {
      c.beginPath()
      c.arc(Math.cos(t) * 300, Math.sin(t) * 104, i === 0 ? 7 : 5, 0, Math.PI * 2)
      c.fillStyle = i === 0 ? a.accent2 : '#FFFFFF'
      c.fill()
    })
    c.restore()
    // orbit 2
    c.save()
    c.translate(630, 280)
    c.rotate(0.66)
    c.beginPath()
    c.ellipse(0, 0, 238, 84, 0, 0, Math.PI * 2)
    c.strokeStyle = 'rgba(43,211,162,.85)'
    c.lineWidth = 3
    c.stroke()
    ;[1.1, 3.9].forEach((t) => {
      c.beginPath()
      c.arc(Math.cos(t) * 238, Math.sin(t) * 84, 6, 0, Math.PI * 2)
      c.fillStyle = '#FFFFFF'
      c.fill()
    })
    c.restore()
    // kite diamond
    c.save()
    c.translate(630, 280)
    c.rotate(Math.PI / 4)
    const kg = c.createLinearGradient(-60, -60, 60, 60)
    kg.addColorStop(0, '#4A76FF')
    kg.addColorStop(1, '#1C44D6')
    rr(c, -58, -58, 116, 116, 22)
    c.fillStyle = kg
    c.fill()
    c.strokeStyle = 'rgba(255,255,255,.55)'
    c.lineWidth = 2.5
    c.stroke()
    c.restore()
    c.beginPath()
    c.arc(630, 280, 14, 0, Math.PI * 2)
    c.fillStyle = '#FFFFFF'
    c.fill()
    c.beginPath()
    c.arc(630, 280, 5, 0, Math.PI * 2)
    c.fillStyle = a.accent2
    c.fill()
    // waypoint crosshairs
    ;[
      [150, 140],
      [862, 448],
    ].forEach(([x, y]) => {
      c.strokeStyle = 'rgba(255,255,255,.34)'
      c.lineWidth = 1.5
      c.beginPath()
      c.arc(x, y, 16, 0, Math.PI * 2)
      c.moveTo(x - 28, y)
      c.lineTo(x + 28, y)
      c.moveTo(x, y - 28)
      c.lineTo(x, y + 28)
      c.stroke()
    })
  },
}

function paint(c, W, H, project) {
  const a = project.art
  c.save()
  c.scale(W / DW, H / DH)
  // base gradient
  const bg = c.createLinearGradient(0, 0, DW, DH)
  bg.addColorStop(0, a.bg[0])
  bg.addColorStop(1, a.bg[1])
  c.fillStyle = bg
  c.fillRect(0, 0, DW, DH)

  // motif
  c.save()
  ;(MOTIFS[a.motif] || MOTIFS.aperture)(c, a)
  c.restore()

  // readability scrim at the bottom
  const dark = a.ink === '#FFFFFF'
  const scrim = c.createLinearGradient(0, 396, 0, DH)
  if (dark) {
    scrim.addColorStop(0, 'rgba(8,12,22,0)')
    scrim.addColorStop(1, 'rgba(8,12,22,.72)')
  } else {
    scrim.addColorStop(0, 'rgba(247,249,252,0)')
    scrim.addColorStop(0.65, 'rgba(247,249,252,.78)')
    scrim.addColorStop(1, 'rgba(247,249,252,.92)')
  }
  c.fillStyle = scrim
  c.fillRect(0, 396, DW, DH - 396)

  // typography block
  c.fillStyle = a.ink
  c.globalAlpha = 0.86
  c.font = '500 23px "DM Mono", ui-monospace, monospace'
  c.textAlign = 'left'
  c.textBaseline = 'alphabetic'
  c.fillText(project.index, 56, 522)
  c.globalAlpha = 1
  c.font = '800 56px "Syne", "Hanken Grotesk", sans-serif'
  c.fillText(project.title, 54, 570)
  c.globalAlpha = 0.86
  c.font = '600 22px "Hanken Grotesk", system-ui, sans-serif'
  c.textAlign = 'right'
  c.fillText(project.category, 906, 522)
  c.restore()
}

/**
 * Paint a project plate onto a DOM canvas of any CSS size (pixel-perfect at DPR).
 */
export function paintPlateCanvas(canvas, project, dpr = 1) {
  if (!canvas || !project) return
  const cssW = canvas.clientWidth || 640
  const cssH = canvas.clientHeight || Math.round((cssW * DH) / DW)
  const W = Math.max(2, Math.round(cssW * dpr))
  const H = Math.max(2, Math.round(cssH * dpr))
  if (canvas.width !== W || canvas.height !== H) {
    canvas.width = W
    canvas.height = H
  }
  const c = canvas.getContext('2d')
  if (!c) return
  c.clearRect(0, 0, W, H)
  paint(c, W, H, project)
}

/** Create an offscreen canvas (960×600) used as a Three.js plate texture. */
export function createPlateCanvas(project, W = 960, H = 600) {
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d')
  if (c) paint(c, W, H, project)
  return canvas
}
