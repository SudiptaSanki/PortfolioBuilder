<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { PHOTOS } from '../data/photos'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useAudio } from '../composables/useAudio'
import cutUrl from '../assets/sato-compass.webp'

const { reduced } = useReducedMotion()
const { playBlip } = useAudio()

const hero = ref(null)
const canvas = ref(null)
const mx = ref(0)
const my = ref(0)
const sy = ref(0)
const wide = ref(true)

let rafScroll = null
let rafLoop = null
let ro = null
let mqWide = null
let W = 0
let H = 0
let dpr = 1

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

const SONAR_BARS = [34, 58, 42, 74, 50, 88, 62, 78, 46, 70, 94, 54, 66, 38]

/* ---------- pointer tilt + scroll travel (4 depth planes) ---------- */

function onMove(e) {
  if (reduced.value || e.pointerType === 'touch' || !hero.value) return
  const r = hero.value.getBoundingClientRect()
  if (!r.width || !r.height) return
  mx.value = clamp(((e.clientX - r.left) / r.width - 0.5) * 2, -1, 1)
  my.value = clamp(((e.clientY - r.top) / r.height - 0.5) * 2, -1, 1)
}

function onLeave() {
  mx.value = 0
  my.value = 0
}

function updateScroll() {
  rafScroll = null
  if (!hero.value) return
  const r = hero.value.getBoundingClientRect()
  sy.value = clamp(-r.top / Math.max(1, r.height), -0.25, 1.1)
}

function onScroll() {
  if (rafScroll) return
  rafScroll = requestAnimationFrame(updateScroll)
}

const z3 = computed(() => (wide.value ? ' translateZ(40px)' : ''))
const z4 = computed(() => (wide.value ? ' translateZ(145px)' : ''))

const l1Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -10).toFixed(2)}px, ${(my.value * -6 + sy.value * 48).toFixed(2)}px, 0) scale(1.07)`,
  }
})

const l2Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -19).toFixed(2)}px, ${(my.value * -11 + sy.value * 30).toFixed(2)}px, 0) scale(1.03)`,
  }
})

const l3Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 7).toFixed(2)}px, ${(my.value * 4 - sy.value * 26).toFixed(2)}px, 0)${z3.value}`,
  }
})

const l4Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -24).toFixed(2)}px, ${(my.value * -14 - sy.value * 62).toFixed(2)}px, 0)${z4.value} rotateY(${(mx.value * 5).toFixed(2)}deg) rotateX(${(-my.value * 4).toFixed(2)}deg)`,
  }
})

/* ---------- L2 canvas: caustic sunbeams + bathymetric sonar contours ---------- */

function drawSituational() {
  const c = canvas.value
  if (!c) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  const t = typeof drawSituational.t === 'number' ? drawSituational.t : 0
  drawFrame(ctx, t)
}

function drawFrame(ctx, t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)

  // 1 · caustic light shafts descending from the surface
  ctx.save()
  ctx.globalCompositeOperation = 'lighter'
  const beams = 7
  for (let i = 0; i < beams; i++) {
    const baseX = ((i + 0.5) / beams) * W + Math.sin(t * 0.16 + i * 1.7) * (24 + i * 3)
    const topW = 16 + (i % 3) * 15
    const skew = Math.sin(t * 0.2 + i * 0.9) * 66 + (i - beams / 2) * 24
    const len = H * (0.62 + (i % 3) * 0.09)
    const g = ctx.createLinearGradient(baseX, 0, baseX + skew, len)
    const a = 0.16 + 0.05 * Math.sin(t * 0.5 + i)
    g.addColorStop(0, `rgba(34, 211, 238, ${a.toFixed(3)})`)
    g.addColorStop(0.55, 'rgba(34, 211, 238, 0.045)')
    g.addColorStop(1, 'rgba(34, 211, 238, 0)')
    ctx.fillStyle = g
    ctx.beginPath()
    ctx.moveTo(baseX - topW, -12)
    ctx.lineTo(baseX + topW, -12)
    ctx.lineTo(baseX + skew + topW * 4.4, len)
    ctx.lineTo(baseX + skew - topW * 4.4, len)
    ctx.closePath()
    ctx.fill()
  }

  // 2 · caustic ripple lines shimmering near the surface
  for (let k = 0; k < 5; k++) {
    ctx.beginPath()
    const y0 = H * 0.05 + k * (H * 0.038)
    for (let x = 0; x <= W; x += 16) {
      const y =
        y0 +
        Math.sin(x * 0.011 + t * 0.55 + k * 1.4) * 13 +
        Math.sin(x * 0.024 - t * 0.4 + k * 0.7) * 6
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = `rgba(127, 231, 248, ${(0.17 - k * 0.026).toFixed(3)})`
    ctx.lineWidth = 1.4
    ctx.stroke()
  }
  ctx.restore()

  // 3 · bathymetric depth contours + sonar sweep + ping ring
  const cx = W * 0.62
  const cy = H * 0.5
  const R = Math.min(W, H) * 0.36
  ctx.save()
  for (let r = 0; r < 8; r++) {
    const rad = R * (0.26 + r * 0.125)
    ctx.beginPath()
    const steps = 72
    for (let s = 0; s <= steps; s++) {
      const a = (s / steps) * Math.PI * 2
      const wob = 1 + Math.sin(a * 3 + r * 0.8) * 0.055 + Math.sin(a * 5 - r * 1.3) * 0.03
      const x = cx + Math.cos(a) * rad * wob
      const y = cy + Math.sin(a) * rad * wob * 0.82
      if (s === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.closePath()
    ctx.strokeStyle = `rgba(34, 211, 238, ${(0.09 + r * 0.026).toFixed(3)})`
    ctx.lineWidth = 1
    ctx.stroke()
  }
  // rotating sweep line
  const sweep = (t * 0.42) % (Math.PI * 2)
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.cos(sweep) * R * 1.06, cy + Math.sin(sweep) * R * 0.88)
  ctx.strokeStyle = 'rgba(34, 211, 238, 0.4)'
  ctx.lineWidth = 1.2
  ctx.stroke()
  // expanding ping ring (coral)
  const pingT = (t % 3.4) / 3.4
  ctx.beginPath()
  ctx.ellipse(cx, cy, R * pingT * 1.06, R * pingT * 0.88, 0, 0, Math.PI * 2)
  ctx.strokeStyle = `rgba(251, 113, 133, ${(0.5 * (1 - pingT)).toFixed(3)})`
  ctx.lineWidth = 1.6
  ctx.stroke()
  ctx.restore()

  // 4 · depth ruler on the left edge + contour labels
  ctx.save()
  ctx.font = '500 10px "IBM Plex Mono", ui-monospace, monospace'
  ctx.fillStyle = 'rgba(240, 249, 255, 0.52)'
  ctx.textBaseline = 'middle'
  const rulerX = Math.max(18, W * 0.028)
  for (let i = 0; i < 9; i++) {
    const y = H * 0.24 + i * (H * 0.068)
    ctx.beginPath()
    ctx.moveTo(rulerX, y)
    ctx.lineTo(rulerX + (i % 2 === 0 ? 18 : 10), y)
    ctx.strokeStyle = 'rgba(34, 211, 238, 0.45)'
    ctx.lineWidth = 1
    ctx.stroke()
    if (i % 2 === 0) ctx.fillText(`${i * 10} m`, rulerX + 24, y)
  }
  ctx.fillStyle = 'rgba(34, 211, 238, 0.62)'
  ctx.fillText('L2 · CAUSTIC FIELD · CONTOUR 1:4000 · SONAR 38 kHz', rulerX + 24, H * 0.24 - 16)
  ctx.restore()
}

function startLoop() {
  if (rafLoop) cancelAnimationFrame(rafLoop)
  rafLoop = null
  if (reduced.value) {
    drawSituational.t = 0
    drawSituational()
    return
  }
  const loop = (ts) => {
    // ~30 fps cap keeps the software-rendered fallback light while staying smooth on GPU
    if (!loop.last || ts - loop.last >= 30) {
      loop.last = ts
      drawSituational.t = ts / 1000
      drawSituational()
    }
    rafLoop = requestAnimationFrame(loop)
  }
  rafLoop = requestAnimationFrame(loop)
}

function resizeCanvas() {
  const c = canvas.value
  if (!c) return
  const r = c.getBoundingClientRect()
  if (!r.width || !r.height) return
  W = Math.round(r.width)
  H = Math.round(r.height)
  dpr = Math.min(window.devicePixelRatio || 1, 1.25)
  c.width = Math.round(W * dpr)
  c.height = Math.round(H * dpr)
  drawSituational()
}

function onWideMq() {
  wide.value = mqWide ? mqWide.matches : window.innerWidth >= 900
}

watch(reduced, () => {
  startLoop()
})

onMounted(() => {
  updateScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  mqWide = window.matchMedia('(min-width: 900px)')
  onWideMq()
  if (mqWide.addEventListener) mqWide.addEventListener('change', onWideMq)
  else if (mqWide.addListener) mqWide.addListener(onWideMq)

  resizeCanvas()
  if (typeof ResizeObserver !== 'undefined' && canvas.value) {
    ro = new ResizeObserver(() => resizeCanvas())
    ro.observe(canvas.value)
  }
  startLoop()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafScroll) cancelAnimationFrame(rafScroll)
  if (rafLoop) cancelAnimationFrame(rafLoop)
  if (ro) ro.disconnect()
  if (mqWide && mqWide.removeEventListener) mqWide.removeEventListener('change', onWideMq)
})
</script>

<template>
  <section
    ref="hero"
    class="hero"
    aria-labelledby="hero-title"
    @pointermove="onMove"
    @pointerleave="onLeave"
  >
    <!-- 4-plane real-photo 3D depth stage — L1 photo, L2 canvas HUD, L3 title tile, L4 cut-out tile -->
    <div class="hero-stage" aria-hidden="true">
      <div class="plane plane-l1" data-depth="-180" :style="l1Style">
        <img
          class="l1-img"
          :src="PHOTOS.heroReef"
          alt=""
          width="1920"
          height="1280"
          fetchpriority="high"
          decoding="async"
        />
        <span class="l1-veil"></span>
        <span class="l1-veil l1-veil--2"></span>
      </div>
      <div class="plane plane-l2" data-depth="-90" :style="l2Style">
        <canvas ref="canvas" class="l2-canvas"></canvas>
      </div>
    </div>

    <div class="bento">
      <div class="tile tile-over">
        <span class="o-l">Kuroshio Institute of Ocean Science</span>
        <span class="o-r">ONNA · OKINAWA</span>
      </div>

      <div class="tile tile-title" data-depth="40" :style="l3Style">
        <span class="title-tag mono" aria-hidden="true">L1 −180 · L2 −90 · L3 +40</span>
        <h1 id="hero-title" class="hero-h1 display">
          <span class="h1-a">SATO</span>{{ ' ' }}<span class="h1-b"><i aria-hidden="true">·</i> OCEAN</span>
        </h1>
        <p class="hero-role">Chair of Marine Biology &amp; Coral Reef Ecology</p>
        <p class="hero-stand">
          Twenty-three years on reef transects — teaching the biology, chemistry and acoustics of
          the coral sea, one dive at a time.
        </p>
        <div class="hero-cta">
          <a class="btn btn-coral" href="#/courses" @click="playBlip(820)">
            Explore field courses <span class="arr" aria-hidden="true">→</span>
          </a>
          <a class="btn btn-ghost" href="#/lab" @click="playBlip(700)">Open the Reef Lab</a>
        </div>
        <p class="hero-meta mono">AUTUMN 2026 · 12 MODULES · 4 TRACKS · ONE OPEN DECK</p>
      </div>

      <div class="tile tile-cut" data-depth="145" :style="l4Style">
        <span class="cut-ring" aria-hidden="true"></span>
        <span class="cut-ring cut-ring--2" aria-hidden="true"></span>
        <img
          class="cut-img"
          :src="cutUrl"
          alt="Cut-out of a vintage brass marine compass with a glass dial and engraved bezel"
          width="900"
          height="873"
          decoding="async"
        />
        <span class="cut-tag mono" aria-hidden="true">L4 · Z +145 px</span>
        <p class="cut-cap mono">FIG. 04 — BRASS PELORUS · 1926 · PEXELS 14436285</p>
      </div>

      <div class="tile tile-s1">
        <span class="s-k mono">Dives logged · 2003–2026</span>
        <span class="s-v display">1,240</span>
        <span class="s-note">Hours under the surface, collar to fins.</span>
      </div>

      <div class="tile tile-s2">
        <span class="s-k mono">Reef transects · deepest</span>
        <span class="s-v-sm display">42 <em>·</em> 256 m</span>
      </div>

      <div class="tile tile-s3">
        <span class="s-k mono">Sonar · 38 kHz · 18.4 m</span>
        <div class="s-sonar-row">
          <span class="s-sonar mono"><i aria-hidden="true"></i>26.8 °C</span>
          <span class="sonar-bars" aria-hidden="true">
            <i v-for="(b, i) in SONAR_BARS" :key="i" :style="{ height: b + '%', animationDelay: i * 0.11 + 's' }"></i>
          </span>
        </div>
      </div>

      <a class="tile tile-cta" href="#/courses" @click="playBlip(820)">
        <span class="cta-k mono">AUTUMN 2026 INTAKE</span>
        <span class="cta-t display">12 field modules →</span>
        <span class="cta-s">Marine biology · Coral ecology · Oceanography · Acoustics</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
/* Styles live in src/styles/hero.css so the grid can be shared with the ticker */
</style>
