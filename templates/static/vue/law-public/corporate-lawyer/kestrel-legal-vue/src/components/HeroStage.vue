<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { PHOTOS } from '../data/photos'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useAudio } from '../composables/useAudio'
import cutUrl from '../assets/kestrel-scales.webp'

const { reduced } = useReducedMotion()
const { playGavel } = useAudio()

const stage = ref(null)
const canvas = ref(null)
const mx = ref(0)
const my = ref(0)
const sy = ref(0)
const pointerActive = ref(false)

let rafScroll = null
let rafAnim = null
let lastPaint = 0
let ro = null
let io = null
let heroVisible = true
let disposed = false
let headerH = 76

const FONT_MONO = '10px "Space Mono", ui-monospace, monospace'
const FONT_MONO_SM = '9px "Space Mono", ui-monospace, monospace'

// Fictional live docket nodes plotted as telemetry on the statutory grid.
const NODES = [
  { x: 0.1, y: 0.24, code: 'KL-0418', red: true },
  { x: 0.19, y: 0.62, code: 'KL-0421', red: false },
  { x: 0.86, y: 0.2, code: 'KL-0402', red: false },
  { x: 0.9, y: 0.56, code: 'KL-0433', red: true },
  { x: 0.28, y: 0.84, code: 'KL-0397', red: false },
  { x: 0.73, y: 0.82, code: 'KL-0440', red: false },
  { x: 0.07, y: 0.46, code: 'KL-0412', red: false },
]

const STATUTES = [
  '17 U.S.C. § 102',
  'CDPA 1988 s.16',
  'EPC Art. 52',
  'Berne Art. 6bis',
  'DSA Art. 17',
  'TRIPS Art. 10',
  'CDPA s.30A',
  'HRA 1998 s.12',
]

function onMove(e) {
  if (e.pointerType === 'touch' || !stage.value) return
  pointerActive.value = true
  if (reduced.value) return
  const r = stage.value.getBoundingClientRect()
  if (!r.width || !r.height) return
  mx.value = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width - 0.5) * 2))
  my.value = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height - 0.5) * 2))
}

function onLeave() {
  pointerActive.value = false
  mx.value = 0
  my.value = 0
}

function updateScroll() {
  rafScroll = null
  const vh = window.innerHeight || 800
  sy.value = Math.max(0, Math.min(1.25, window.scrollY / vh))
}

function onScroll() {
  if (rafScroll) return
  rafScroll = requestAnimationFrame(updateScroll)
}

function measureHeader() {
  try {
    const raw = getComputedStyle(document.documentElement).getPropertyValue('--head-h')
    headerH = Math.round(parseFloat(raw)) || 76
  } catch {
    headerH = 76
  }
}

function onResize() {
  measureHeader()
  paint(performance.now())
}

// Z-depth → parallax multipliers: far planes drift opposite and slowly,
// nearer planes follow the pointer and rise against the scroll.
const l1Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -10).toFixed(2)}px, ${(my.value * -5 + sy.value * 54).toFixed(2)}px, 0) scale(1.06)`,
  }
})
const l2Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -5).toFixed(2)}px, ${(my.value * -3 + sy.value * 28).toFixed(2)}px, 0)`,
  }
})
const l3Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 4).toFixed(2)}px, ${(my.value * 2.5 - sy.value * 10).toFixed(2)}px, 0)`,
  }
})
const l4Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 18).toFixed(2)}px, ${(my.value * 10 - sy.value * 22).toFixed(2)}px, 0) rotate(${(mx.value * 2).toFixed(2)}deg)`,
  }
})

/* ---------------- L2 · Canvas statutory grid & docket telemetry HUD --------------- */

function paint(ts) {
  const cv = canvas.value
  if (!cv) return
  const ctx = cv.getContext('2d')
  if (!ctx) return
  const w = cv.clientWidth
  const h = cv.clientHeight
  if (!w || !h) return

  const dpr = Math.min(2, window.devicePixelRatio || 1)
  const tw = Math.round(w * dpr)
  const th = Math.round(h * dpr)
  if (cv.width !== tw || cv.height !== th) {
    cv.width = tw
    cv.height = th
  }
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  const t = reduced.value ? 0.3 : (((ts || 0) % 26000) / 26000)
  const pad = Math.max(18, Math.min(56, w * 0.042))
  const x0 = pad
  const x1 = w - pad
  // Start the grid below the fixed header so the telemetry never sits under the brand.
  const y0 = headerH + Math.max(48, pad * 1.15)
  const y1 = h - Math.max(30, pad * 1.15)
  const gw = x1 - x0
  const gh = y1 - y0

  // 1 · 12-column statutory grid
  ctx.lineWidth = 1
  for (let i = 0; i <= 12; i++) {
    const x = Math.round(x0 + (gw * i) / 12) + 0.5
    ctx.strokeStyle = i % 3 === 0 ? 'rgba(248,250,252,0.15)' : 'rgba(248,250,252,0.065)'
    ctx.beginPath()
    ctx.moveTo(x, y0)
    ctx.lineTo(x, y1)
    ctx.stroke()
  }
  // 6 horizontal baselines
  for (let k = 0; k <= 6; k++) {
    const y = Math.round(y0 + (gh * k) / 6) + 0.5
    ctx.strokeStyle = k === 0 || k === 6 ? 'rgba(248,250,252,0.13)' : 'rgba(248,250,252,0.055)'
    ctx.beginPath()
    ctx.moveTo(x0, y)
    ctx.lineTo(x1, y)
    ctx.stroke()
  }

  // 2 · side rulers with ticks and numerals
  ctx.font = FONT_MONO_SM
  ctx.textBaseline = 'middle'
  const step = 26
  let idx = 0
  for (let y = y0; y <= y1; y += step) {
    const major = idx % 4 === 0
    const len = major ? 15 : 7
    const yy = Math.round(y) + 0.5
    ctx.strokeStyle = major ? 'rgba(248,250,252,0.34)' : 'rgba(248,250,252,0.16)'
    ctx.beginPath()
    ctx.moveTo(x0 - len, yy)
    ctx.lineTo(x0, yy)
    ctx.moveTo(x1, yy)
    ctx.lineTo(x1 + len, yy)
    ctx.stroke()
    if (major) {
      ctx.fillStyle = 'rgba(248,250,252,0.34)'
      ctx.textAlign = 'left'
      ctx.fillText(String(idx * 12).padStart(3, '0'), x0 - len - 24, yy)
      ctx.textAlign = 'right'
      ctx.fillText(String(idx * 12).padStart(3, '0'), x1 + len + 24, yy)
    }
    idx += 1
  }

  // 3 · corner telemetry blocks
  ctx.font = FONT_MONO
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.fillStyle = 'rgba(248,250,252,0.62)'
  ctx.fillText('STATUTE GRID · XII COL', x0, y0 - 20)
  ctx.fillStyle = 'rgba(248,250,252,0.34)'
  ctx.font = FONT_MONO_SM
  ctx.fillText('BASELINE 72 · TRIM 12 · Z −090', x0, y0 - 7)

  ctx.textAlign = 'right'
  ctx.font = FONT_MONO
  ctx.fillStyle = 'rgba(248,250,252,0.62)'
  ctx.fillText('CASE DOCKET · 07 LIVE', x1, y0 - 20)
  ctx.font = FONT_MONO_SM
  const pulse = 0.45 + 0.45 * Math.sin(t * Math.PI * 2 * 8)
  ctx.fillStyle = `rgba(220,38,38,${pulse.toFixed(2)})`
  ctx.beginPath()
  ctx.arc(x1 - 124, y0 - 4, 2.6, 0, Math.PI * 2)
  ctx.fill()
  ctx.fillStyle = 'rgba(248,250,252,0.34)'
  ctx.textAlign = 'right'
  ctx.fillText('SYNC · LIVE · 18 DEC 2026', x1, y0 - 7)

  // 4 · scan line sweeping the grid with statute citations
  const sx = x0 + gw * (0.07 + 0.86 * t)
  const scanGrad = ctx.createLinearGradient(sx - 46, 0, sx + 6, 0)
  scanGrad.addColorStop(0, 'rgba(217,119,6,0)')
  scanGrad.addColorStop(0.86, 'rgba(217,119,6,0.12)')
  scanGrad.addColorStop(1, 'rgba(217,119,6,0.42)')
  ctx.fillStyle = scanGrad
  ctx.fillRect(sx - 46, y0, 52, gh)
  ctx.strokeStyle = 'rgba(217,119,6,0.62)'
  ctx.beginPath()
  ctx.moveTo(Math.round(sx) + 0.5, y0)
  ctx.lineTo(Math.round(sx) + 0.5, y1)
  ctx.stroke()

  ctx.font = FONT_MONO_SM
  ctx.textAlign = 'left'
  ctx.fillStyle = 'rgba(217,119,6,0.85)'
  ctx.fillText(`SCAN ${String(Math.round(t * 100)).padStart(2, '0')}%`, Math.min(sx + 7, x1 - 76), y0 + 12)

  // citations riding the scan line
  const ci = Math.floor(t * 80) % STATUTES.length
  ctx.fillStyle = 'rgba(248,250,252,0.52)'
  for (let k = 0; k < 3; k++) {
    const cy = y0 + gh * (0.18 + 0.27 * ((ci + k * 3) % 4))
    ctx.fillText(STATUTES[(ci + k * 2) % STATUTES.length], Math.min(sx + 8, x1 - 132), cy)
  }

  // 5 · docket nodes on the grid
  ctx.textBaseline = 'middle'
  for (let i = 0; i < NODES.length; i++) {
    const n = NODES[i]
    const nx = x0 + gw * n.x
    const ny = y0 + gh * n.y
    const a = 0.5 + 0.35 * Math.sin(t * Math.PI * 2 * 4 + i * 1.3)
    ctx.strokeStyle = n.red ? `rgba(220,38,38,${a.toFixed(2)})` : `rgba(217,119,6,${a.toFixed(2)})`
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.arc(nx, ny, 5, 0, Math.PI * 2)
    ctx.moveTo(nx - 9, ny)
    ctx.lineTo(nx + 9, ny)
    ctx.moveTo(nx, ny - 9)
    ctx.lineTo(nx, ny + 9)
    ctx.stroke()
    ctx.fillStyle = n.red ? 'rgba(220,38,38,0.9)' : 'rgba(217,119,6,0.9)'
    ctx.beginPath()
    ctx.arc(nx, ny, 1.6, 0, Math.PI * 2)
    ctx.fill()
    ctx.font = FONT_MONO_SM
    ctx.textAlign = n.x > 0.5 ? 'right' : 'left'
    ctx.fillStyle = 'rgba(248,250,252,0.5)'
    ctx.fillText(n.code, nx + (n.x > 0.5 ? -13 : 13), ny - 1)
  }

  // 6 · bottom labels
  const by = Math.min(y1 + 18, h - 10)
  ctx.textAlign = 'left'
  ctx.font = FONT_MONO_SM
  ctx.fillStyle = 'rgba(248,250,252,0.36)'
  ctx.fillText('PLANE L2 · HUD · −090 PX', x0, by)
  if (w >= 640) {
    ctx.textAlign = 'right'
    ctx.fillText('KESTREL LEGAL · CHAMBERS SYSTEM 2026', x1, by)
  }

  // 7 · pointer reticle — only while a mouse/fine pointer is over the stage
  if (pointerActive.value && !reduced.value) {
    const rx = x0 + ((mx.value + 1) / 2) * gw
    const ry = y0 + ((my.value + 1) / 2) * gh
    ctx.strokeStyle = 'rgba(248,250,252,0.26)'
    ctx.setLineDash([2, 6])
    ctx.beginPath()
    ctx.moveTo(x0, Math.round(ry) + 0.5)
    ctx.lineTo(x1, Math.round(ry) + 0.5)
    ctx.moveTo(Math.round(rx) + 0.5, y0)
    ctx.lineTo(Math.round(rx) + 0.5, y1)
    ctx.stroke()
    ctx.setLineDash([])
    ctx.strokeStyle = 'rgba(217,119,6,0.7)'
    ctx.beginPath()
    ctx.arc(rx, ry, 12, 0, Math.PI * 2)
    ctx.stroke()
    ctx.fillStyle = 'rgba(248,250,252,0.62)'
    ctx.font = FONT_MONO_SM
    ctx.textAlign = rx > x1 - 110 ? 'right' : 'left'
    ctx.fillText(
      `X ${String(Math.round(rx)).padStart(4, '0')} · Y ${String(Math.round(ry)).padStart(4, '0')}`,
      rx + (rx > x1 - 110 ? -18 : 18),
      ry - 16
    )
  }
}

function frame(ts) {
  if (disposed || !heroVisible) {
    rafAnim = null
    return
  }
  if (ts - lastPaint >= 33) {
    lastPaint = ts
    paint(ts)
  }
  rafAnim = requestAnimationFrame(frame)
}

function startLoop() {
  if (rafAnim || reduced.value || !heroVisible) return
  rafAnim = requestAnimationFrame(frame)
}

function stopLoop() {
  if (rafAnim) cancelAnimationFrame(rafAnim)
  rafAnim = null
}

// Pause the HUD loop while the hero is scrolled out of view (or the tab is hidden).
function setHeroVisible(v) {
  heroVisible = v
  if (v) {
    paint(performance.now())
    startLoop()
  } else {
    stopLoop()
  }
}

watch(reduced, (isReduced) => {
  if (isReduced) {
    stopLoop()
    mx.value = 0
    my.value = 0
    sy.value = Math.max(0, Math.min(1.25, window.scrollY / (window.innerHeight || 800)))
    paint(performance.now())
  } else {
    startLoop()
  }
})

onMounted(() => {
  measureHeader()
  updateScroll()
  paint(performance.now())
  if (!reduced.value) startLoop()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onResize)
  if (typeof ResizeObserver !== 'undefined' && stage.value) {
    ro = new ResizeObserver(() => paint(performance.now()))
    ro.observe(stage.value)
  }
  if (typeof IntersectionObserver !== 'undefined' && stage.value) {
    io = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setHeroVisible(entries[0].isIntersecting)
      },
      { threshold: 0.02 }
    )
    io.observe(stage.value)
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => paint(performance.now())).catch(() => {})
  }
})

onUnmounted(() => {
  disposed = true
  stopLoop()
  if (rafScroll) cancelAnimationFrame(rafScroll)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onResize)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
})
</script>

<template>
  <section
    ref="stage"
    class="hero"
    data-hero
    aria-labelledby="hero-title"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <div class="hero-planes">
      <!-- L1 · Z −180 · real Pexels photograph of the historic library hall -->
      <div class="plane plane-l1" data-depth="-180" :style="l1Style">
        <img
          class="hero-photo"
          :src="PHOTOS.heroLibrary"
          alt="The grand chambers library hall — a painted ceiling, two galleries of walnut bookshelves and a long reading table washed in window light"
          width="1600"
          height="1064"
          fetchpriority="high"
          decoding="async"
        />
        <div class="hero-wash"></div>
        <div class="hero-vignette"></div>
        <p class="hero-plate mono">Plate L1 · Historic library hall · Pexels 13979361</p>
        <p class="hero-fig mono" aria-hidden="true">Fig. L1 — Chambers library, looking west</p>
      </div>

      <!-- L2 · Z −90 · Canvas statutory grid & case-docket hairline telemetry HUD -->
      <div class="plane plane-l2" data-depth="-90" :style="l2Style" aria-hidden="true">
        <canvas ref="canvas" class="hud-canvas" data-hud-canvas></canvas>
        <div class="grain"></div>
      </div>

      <!-- L3 · Z +40 · centred floating glass monolith with the display masthead -->
      <div class="plane plane-l3" data-depth="40" :style="l3Style">
        <div class="monolith" data-monolith>
          <span class="mono-corner tl" aria-hidden="true"></span>
          <span class="mono-corner tr" aria-hidden="true"></span>
          <span class="mono-corner bl" aria-hidden="true"></span>
          <span class="mono-corner br" aria-hidden="true"></span>

          <p class="hero-overline mono">
            Boutique IP, Media &amp; Technology Law Chambers <span aria-hidden="true">·</span> London <span aria-hidden="true">·</span> Est. 2012
          </p>

          <h1 id="hero-title" class="hero-title">
            <span class="ht-word">KESTREL</span>
            <span class="ht-dot" aria-hidden="true">·</span>
            <span class="ht-word ht-law">LAW</span>
          </h1>

          <p class="hero-standfirst">
            Counsel for the rights that move culture and technology — copyright, patents, media,
            and the law of machine learning.
          </p>

          <div class="hero-ctas">
            <a class="btn btn-crimson" href="#/royalty-lab" data-hero-cta="lab" @click="playGavel(0.6)">
              Open the Royalty Lab <span class="btn-arrow" aria-hidden="true">→</span>
            </a>
            <a class="btn btn-ghost" href="#/consult" data-hero-cta="consult" @click="playGavel(0.6)">
              Book a consultation
            </a>
          </div>

          <dl class="hero-meta">
            <div>
              <dt>Precedents</dt>
              <dd>12 briefs</dd>
            </div>
            <div>
              <dt>Benches</dt>
              <dd>4 practices</dd>
            </div>
            <div>
              <dt>Territories</dt>
              <dd>28 licensed</dd>
            </div>
            <div>
              <dt>Docket</dt>
              <dd>7 live matters</dd>
            </div>
          </dl>

          <p class="mono-foot mono" aria-hidden="true">
            <span>Chambers file · 2026</span>
            <span>Z +040 · Glass monolith</span>
          </p>
        </div>
      </div>

      <!-- L4 · Z +145 · rembg cut-out brass balance scale, transparent WebP -->
      <div class="plane plane-l4" data-depth="145" :style="l4Style" aria-hidden="true">
        <div class="cutout-glow"></div>
        <img
          class="cutout"
          :src="cutUrl"
          alt=""
          width="582"
          height="624"
          decoding="async"
          data-cutout
        />
      </div>
    </div>

    <p class="hero-cue mono" aria-hidden="true">
      <span class="cue-line"></span> Scroll · four benches below
    </p>
  </section>
</template>
