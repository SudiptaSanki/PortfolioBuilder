<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { PHOTOS } from '../data/photos'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()

const seam = ref(50) // percent of width showing the healthy state (left side)
const wrap = ref(null)
const cv = ref(null)

let W = 0
let H = 0
let dpr = 1
let ro = null
let dragging = false
let lastBlip = 0

const img = new Image()
let imgReady = false
let healthyC = null
let bleachedC = null
let cells = []

const MIN = 6
const MAX = 94

const METRICS = [
  { k: 'Coral cover', h: 62, b: 9, unit: '%', dec: 0 },
  { k: 'Symbiont density', h: 2.4, b: 0.06, unit: 'M/cm²', dec: 2 },
  { k: 'Degree heating weeks', h: 0, b: 12, unit: '°C-weeks', dec: 1 },
  { k: 'Reef soundscape', h: 74, b: 41, unit: 'dB', dec: 0 },
]

const exposure = computed(() => 1 - seam.value / 100)

const readouts = computed(() =>
  METRICS.map((m) => {
    const v = m.h + (m.b - m.h) * exposure.value
    return { ...m, v: v.toFixed(m.dec) }
  })
)

function seededRandom(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function clipPoly(poly, nx, ny, c) {
  const out = []
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i]
    const b = poly[(i + 1) % poly.length]
    const da = nx * a.x + ny * a.y - c
    const db = nx * b.x + ny * b.y - c
    const ina = da <= 0
    const inb = db <= 0
    if (ina) out.push(a)
    if (ina !== inb) {
      const t = da / (da - db)
      out.push({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t })
    }
  }
  return out
}

function buildCells(w, h) {
  const rand = seededRandom(20261218)
  const cols = 7
  const rows = 5
  const seeds = []
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const jx = (rand() - 0.5) * 0.72
      const jy = (rand() - 0.5) * 0.72
      seeds.push({
        x: ((c + 0.5 + jx) / cols) * w,
        y: ((r + 0.5 + jy) / rows) * h,
      })
    }
  }
  const rect = [
    { x: 0, y: 0 },
    { x: w, y: 0 },
    { x: w, y: h },
    { x: 0, y: h },
  ]
  const result = []
  for (let i = 0; i < seeds.length; i++) {
    let poly = rect
    const si = seeds[i]
    for (let j = 0; j < seeds.length && poly.length; j++) {
      if (j === i) continue
      const sj = seeds[j]
      const nx = sj.x - si.x
      const ny = sj.y - si.y
      const c =
        (sj.x * sj.x + sj.y * sj.y - (si.x * si.x + si.y * si.y)) / 2
      poly = clipPoly(poly, nx, ny, c)
    }
    if (poly.length >= 3) {
      // polygon centroid
      let area = 0
      let cx = 0
      let cy = 0
      for (let k = 0; k < poly.length; k++) {
        const p = poly[k]
        const q = poly[(k + 1) % poly.length]
        const f = p.x * q.y - q.x * p.y
        area += f
        cx += (p.x + q.x) * f
        cy += (p.y + q.y) * f
      }
      if (Math.abs(area) > 0.001) {
        cx /= 6 * area
        cy /= 6 * area
      } else {
        cx = poly.reduce((n, p) => n + p.x, 0) / poly.length
        cy = poly.reduce((n, p) => n + p.y, 0) / poly.length
      }
      result.push({ poly, cx, cy })
    }
  }
  return result
}

function coverDraw(ctx, image, w, h) {
  const iw = image.naturalWidth || 1600
  const ih = image.naturalHeight || 1200
  const scale = Math.max(w / iw, h / ih)
  const sw = w / scale
  const sh = h / scale
  const sx = (iw - sw) / 2
  const sy = (ih - sh) / 2
  ctx.drawImage(image, sx, sy, sw, sh, 0, 0, w, h)
}

function buildOffscreens() {
  if (!imgReady || !W || !H) return
  healthyC = document.createElement('canvas')
  healthyC.width = W
  healthyC.height = H
  const hx = healthyC.getContext('2d')
  coverDraw(hx, img, W, H)
  hx.fillStyle = 'rgba(4, 21, 31, 0.12)'
  hx.fillRect(0, 0, W, H)

  bleachedC = document.createElement('canvas')
  bleachedC.width = W
  bleachedC.height = H
  const bx = bleachedC.getContext('2d')
  bx.filter = 'saturate(0.08) brightness(1.34) contrast(0.9) hue-rotate(-8deg)'
  coverDraw(bx, img, W, H)
  bx.filter = 'none'
  bx.fillStyle = 'rgba(226, 244, 250, 0.22)'
  bx.fillRect(0, 0, W, H)
}

function render() {
  const c = cv.value
  if (!c || !W || !H) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)
  if (!imgReady || !healthyC) {
    ctx.fillStyle = '#072330'
    ctx.fillRect(0, 0, W, H)
    return
  }
  const seamPx = (seam.value / 100) * W
  for (const cell of cells) {
    const src = cell.cx < seamPx ? healthyC : bleachedC
    ctx.save()
    ctx.beginPath()
    const p = cell.poly
    ctx.moveTo(p[0].x, p[0].y)
    for (let k = 1; k < p.length; k++) ctx.lineTo(p[k].x, p[k].y)
    ctx.closePath()
    ctx.clip()
    ctx.drawImage(src, 0, 0, W, H, 0, 0, W, H)
    ctx.restore()
  }
  // Voronoi cell seams — the crack-seam mosaic
  ctx.save()
  ctx.strokeStyle = 'rgba(240, 249, 255, 0.26)'
  ctx.lineWidth = 1
  for (const cell of cells) {
    ctx.beginPath()
    const p = cell.poly
    ctx.moveTo(p[0].x, p[0].y)
    for (let k = 1; k < p.length; k++) ctx.lineTo(p[k].x, p[k].y)
    ctx.closePath()
    ctx.stroke()
  }
  ctx.restore()
}

function resize() {
  const w = wrap.value
  const c = cv.value
  if (!w || !c) return
  const r = w.getBoundingClientRect()
  if (!r.width || !r.height) return
  W = Math.round(r.width)
  H = Math.round(r.height)
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(W * dpr)
  c.height = Math.round(H * dpr)
  cells = buildCells(W, H)
  buildOffscreens()
  render()
}

/* ---------- interaction ---------- */

function setFromClientX(clientX) {
  if (!wrap.value) return
  const r = wrap.value.getBoundingClientRect()
  if (!r.width) return
  const pct = ((clientX - r.left) / r.width) * 100
  const next = Math.max(MIN, Math.min(MAX, Math.round(pct * 10) / 10))
  if (next !== seam.value) {
    seam.value = next
    const now = performance.now()
    if (now - lastBlip > 110) {
      lastBlip = now
      playBlip(480 + next * 4, 0.5)
    }
  }
}

function onDown(e) {
  if (e.button !== undefined && e.button !== 0) return
  dragging = true
  try {
    wrap.value.setPointerCapture(e.pointerId)
  } catch {
    /* noop */
  }
  setFromClientX(e.clientX)
}

function onMove(e) {
  if (!dragging) return
  setFromClientX(e.clientX)
}

function onUp(e) {
  dragging = false
  try {
    wrap.value.releasePointerCapture(e.pointerId)
  } catch {
    /* noop */
  }
}

function nudge(delta) {
  seam.value = Math.max(MIN, Math.min(MAX, Math.round((seam.value + delta) * 10) / 10))
  playBlip(520 + seam.value * 3, 0.5)
}

function onKey(e) {
  const step = e.shiftKey ? 8 : 2
  if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
    e.preventDefault()
    nudge(-step)
  } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
    e.preventDefault()
    nudge(step)
  } else if (e.key === 'Home') {
    e.preventDefault()
    seam.value = MIN
  } else if (e.key === 'End') {
    e.preventDefault()
    seam.value = MAX
  } else if (e.key === 'PageUp') {
    e.preventDefault()
    nudge(10)
  } else if (e.key === 'PageDown') {
    e.preventDefault()
    nudge(-10)
  }
}

watch(seam, () => render())

onMounted(() => {
  img.decoding = 'async'
  img.onload = () => {
    imgReady = true
    buildOffscreens()
    render()
  }
  img.onerror = () => {
    imgReady = false
    render()
  }
  img.src = PHOTOS.compareReef
  resize()
  if (typeof ResizeObserver !== 'undefined' && wrap.value) {
    ro = new ResizeObserver(() => resize())
    ro.observe(wrap.value)
  }
})

onUnmounted(() => {
  if (ro) ro.disconnect()
  img.onload = null
  img.onerror = null
})
</script>

<template>
  <div class="compare-layout">
    <div
      ref="wrap"
      class="compare"
      @pointerdown="onDown"
      @pointermove="onMove"
      @pointerup="onUp"
      @pointercancel="onUp"
    >
      <canvas
        ref="cv"
        class="compare-canvas"
        role="img"
        aria-label="Voronoi crack-seam comparison of one coral reef frame: healthy and colourful on the left, pale and bleached on the right"
      ></canvas>
      <span class="compare-tag compare-tag--h mono"><i aria-hidden="true"></i>Healthy · 0 DHW</span>
      <span class="compare-tag compare-tag--b mono"><i aria-hidden="true"></i>Bleached · 12 DHW</span>

      <button
        class="seam-handle"
        type="button"
        role="slider"
        aria-label="Crack seam between healthy and bleached reef"
        aria-valuemin="6"
        aria-valuemax="94"
        :aria-valuenow="Math.round(seam)"
        :aria-valuetext="`Healthy share ${Math.round(seam)} percent`"
        :style="{ left: seam + '%' }"
        @keydown="onKey"
      >
        <span class="seam-line" aria-hidden="true"></span>
        <span class="seam-grip" aria-hidden="true">⇄</span>
      </button>

      <p class="compare-hint mono">Drag the seam — or focus the grip and use ← →</p>
    </div>

    <aside class="compare-panel" aria-label="Live reef health readouts">
      <p class="panel-k mono">SEAM AT {{ Math.round(seam) }}% HEALTHY</p>
      <dl class="compare-stats">
        <div v-for="m in readouts" :key="m.k" class="compare-stat">
          <dt>{{ m.k }}</dt>
          <dd>
            <span class="mono">{{ m.v }}</span>
            <small class="mono">{{ m.unit }}</small>
          </dd>
          <span class="stat-bar" aria-hidden="true">
            <i
              :style="{
                width:
                  Math.max(
                    4,
                    Math.min(
                      100,
                      ((m.v - Math.min(m.h, m.b)) / Math.max(0.0001, Math.abs(m.h - m.b))) * 100
                    )
                  ) + '%',
              }"
            ></i>
          </span>
        </div>
      </dl>
      <p class="compare-note">
        One reef frame, two states. The bleached half is a teaching grade of the same photograph at
        twelve degree-heating weeks — pale tissue, symbionts expelled, soundscape gone quiet.
      </p>
      <p class="compare-credit mono">PHOTO · PEXELS 7082811 · FRANCESCO UNGARO</p>
    </aside>
  </div>
</template>
