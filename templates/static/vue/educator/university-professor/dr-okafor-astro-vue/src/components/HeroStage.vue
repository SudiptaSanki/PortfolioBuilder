<script setup>
import { ref, computed, onMounted, onUnmounted, watch } from 'vue'
import { PHOTOS } from '../data/photos'
import { useReducedMotion } from '../composables/useReducedMotion'
import { useAudio } from '../composables/useAudio'
import cutUrl from '../assets/okafor-meteorite.webp'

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
let io = null
let mqWide = null
let visible = true
let W = 0
let H = 0
let dpr = 1

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v))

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
    transform: `translate3d(${(mx.value * -10).toFixed(2)}px, ${(my.value * -6 + sy.value * 48).toFixed(2)}px, 0) scale(1.08)`,
  }
})

const l2Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -18).toFixed(2)}px, ${(my.value * -10 + sy.value * 30).toFixed(2)}px, 0) scale(1.03)`,
  }
})

const l3Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * 6).toFixed(2)}px, ${(my.value * 4 - sy.value * 22).toFixed(2)}px, 0)${z3.value}`,
  }
})

const l4Style = computed(() => {
  if (reduced.value) return {}
  return {
    transform: `translate3d(${(mx.value * -22).toFixed(2)}px, ${(my.value * -13 - sy.value * 58).toFixed(2)}px, 0)${z4.value} rotateY(${(mx.value * 5).toFixed(2)}deg) rotateX(${(-my.value * 4).toFixed(2)}deg)`,
  }
})

/* ---------- L2 canvas: orbital transit & spectroscopic reticle HUD ---------- */

const SPECTRAL_LINES = [
  { x: 0.06, s: 0.5, tag: '' },
  { x: 0.105, s: 0.85, tag: '' },
  { x: 0.165, s: 0.5, tag: '' },
  { x: 0.235, s: 0.95, tag: 'H2O 1.4' },
  { x: 0.3, s: 0.6, tag: '' },
  { x: 0.365, s: 0.45, tag: '' },
  { x: 0.43, s: 0.9, tag: 'CO2 4.3' },
  { x: 0.485, s: 0.5, tag: '' },
  { x: 0.545, s: 0.75, tag: '' },
  { x: 0.61, s: 0.55, tag: '' },
  { x: 0.675, s: 0.95, tag: 'CH4 3.3' },
  { x: 0.73, s: 0.45, tag: '' },
  { x: 0.79, s: 0.7, tag: '' },
  { x: 0.845, s: 0.4, tag: '' },
  { x: 0.905, s: 0.8, tag: '' },
  { x: 0.95, s: 0.5, tag: '' },
]

function drawFrame(ctx, t) {
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, W, H)

  const narrow = W < 900
  const cx = narrow ? W * 0.58 : W * 0.7
  const cy = narrow ? H * 0.13 : H * 0.43
  const R = narrow ? Math.min(W * 0.36, H * 0.11) : Math.min(W, H) * 0.3
  const rot = -0.3

  /* 1 · orbital ellipses with travelling worlds */
  ctx.save()
  ctx.translate(cx, cy)
  ctx.rotate(rot)
  const orbits = [
    { k: 0.5, dash: [3, 6], speed: 0.34, offset: 0.4, coral: false },
    { k: 0.78, dash: [], speed: 0.22, offset: 2.1, coral: true },
    { k: 1.08, dash: [2, 7], speed: 0.13, offset: 4.2, coral: false },
  ]
  orbits.forEach((o) => {
    const rx = R * o.k
    const ry = R * o.k * 0.58
    ctx.beginPath()
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2)
    ctx.strokeStyle = o.coral ? 'rgba(244, 63, 94, 0.4)' : 'rgba(56, 189, 248, 0.34)'
    ctx.lineWidth = 1
    ctx.setLineDash(o.dash)
    ctx.stroke()
    ctx.setLineDash([])
    const a = t * o.speed + o.offset
    const px = Math.cos(a) * rx
    const py = Math.sin(a) * ry
    ctx.beginPath()
    ctx.arc(px, py, o.coral ? 3.4 : 2.4, 0, Math.PI * 2)
    ctx.fillStyle = o.coral ? 'rgba(244, 63, 94, 0.95)' : 'rgba(240, 246, 255, 0.9)'
    ctx.fill()
  })
  ctx.restore()

  /* 2 · reticle rings, ticks and crosshair */
  ctx.save()
  const rings = [1, 0.74, 0.46]
  rings.forEach((k, i) => {
    ctx.beginPath()
    ctx.arc(cx, cy, R * k, 0, Math.PI * 2)
    ctx.strokeStyle = `rgba(56, 189, 248, ${i === 0 ? 0.42 : 0.2})`
    ctx.lineWidth = i === 0 ? 1.3 : 1
    ctx.stroke()
  })
  for (let i = 0; i < 48; i++) {
    const a = (i / 48) * Math.PI * 2
    const major = i % 4 === 0
    const len = major ? 10 : 5
    const r1 = R * 1.02
    const r2 = R * 1.02 + len
    ctx.beginPath()
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1)
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2)
    ctx.strokeStyle = major ? 'rgba(56, 189, 248, 0.55)' : 'rgba(240, 246, 255, 0.28)'
    ctx.lineWidth = major ? 1.2 : 1
    ctx.stroke()
  }
  ctx.setLineDash([4, 6])
  ctx.strokeStyle = 'rgba(240, 246, 255, 0.22)'
  ctx.lineWidth = 1
  ctx.beginPath()
  ctx.moveTo(cx - R * 1.34, cy)
  ctx.lineTo(cx + R * 1.34, cy)
  ctx.moveTo(cx, cy - R * 1.28)
  ctx.lineTo(cx, cy + R * 1.28)
  ctx.stroke()
  ctx.setLineDash([])

  // rotating coral sweep
  const sweep = (t * 0.55) % (Math.PI * 2)
  for (let k = 0; k < 18; k++) {
    const a0 = sweep - (k + 1) * 0.04
    const a1 = sweep - k * 0.04
    ctx.beginPath()
    ctx.arc(cx, cy, R * 1.01, a0, a1)
    ctx.strokeStyle = `rgba(244, 63, 94, ${(0.55 * (1 - k / 18)).toFixed(3)})`
    ctx.lineWidth = 2.2
    ctx.stroke()
  }
  ctx.beginPath()
  ctx.moveTo(cx, cy)
  ctx.lineTo(cx + Math.cos(sweep) * R * 1.01, cy + Math.sin(sweep) * R * 1.01)
  ctx.strokeStyle = 'rgba(244, 63, 94, 0.5)'
  ctx.lineWidth = 1
  ctx.stroke()

  // centre star pip
  ctx.beginPath()
  ctx.arc(cx, cy, 4, 0, Math.PI * 2)
  ctx.fillStyle = 'rgba(240, 246, 255, 0.9)'
  ctx.fill()
  ctx.beginPath()
  ctx.arc(cx, cy, 9 + Math.sin(t * 1.4) * 1.5, 0, Math.PI * 2)
  ctx.strokeStyle = 'rgba(56, 189, 248, 0.45)'
  ctx.lineWidth = 1
  ctx.stroke()

  // reticle labels
  ctx.font = '700 10px "Commit Mono", ui-monospace, monospace'
  ctx.textBaseline = 'middle'
  ctx.fillStyle = 'rgba(56, 189, 248, 0.8)'
  ctx.fillText('L2 · ORBITAL TRANSIT RETICLE', cx - R * 1.02, cy - R * 1.28 - 16)
  ctx.fillStyle = 'rgba(240, 246, 255, 0.55)'
  ctx.fillText('0.35–5.2 µm · HZ 0.95–1.67 AU · P 365 d', cx - R * 1.02, cy - R * 1.28 + 2)
  ctx.restore()

  /* 3 · spectroscopic absorption strip along the bottom (desktop only) */
  if (!narrow) {
    const x0 = W * 0.045
    const x1 = W * 0.955
    const y0 = H - 18
    ctx.save()
    ctx.strokeStyle = 'rgba(240, 246, 255, 0.24)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(x0, y0)
    ctx.lineTo(x1, y0)
    ctx.stroke()
    SPECTRAL_LINES.forEach((l, i) => {
      const x = x0 + (x1 - x0) * l.x
      const h = 10 + l.s * 26 * (0.86 + 0.14 * Math.sin(t * 0.9 + i * 1.3))
      const named = l.tag !== ''
      ctx.beginPath()
      ctx.moveTo(x, y0)
      ctx.lineTo(x, y0 - h)
      ctx.strokeStyle = named ? 'rgba(244, 63, 94, 0.75)' : 'rgba(56, 189, 248, 0.42)'
      ctx.lineWidth = named ? 1.8 : 1
      ctx.stroke()
      if (named) {
        ctx.font = '700 9px "Commit Mono", ui-monospace, monospace'
        ctx.fillStyle = 'rgba(244, 63, 94, 0.85)'
        ctx.textBaseline = 'alphabetic'
        ctx.fillText(l.tag, x + 5, y0 - h - 5)
      }
    })
    // scanning cursor
    const scanX = x0 + (((t * 0.045) % 1) + 1) % 1 * (x1 - x0)
    ctx.beginPath()
    ctx.moveTo(scanX, y0 - 40)
    ctx.lineTo(scanX, y0)
    ctx.strokeStyle = 'rgba(240, 246, 255, 0.5)'
    ctx.lineWidth = 1
    ctx.stroke()
    ctx.font = '700 9px "Commit Mono", ui-monospace, monospace'
    ctx.fillStyle = 'rgba(240, 246, 255, 0.5)'
    ctx.textBaseline = 'alphabetic'
    ctx.fillText('L3 · TRANSMISSION SPECTRUM · 0.35–5.2 µm', x0 + 4, y0 - 44)
    ctx.restore()
  }
}

function drawSituational() {
  const c = canvas.value
  if (!c) return
  const ctx = c.getContext('2d')
  if (!ctx) return
  const t = typeof drawSituational.t === 'number' ? drawSituational.t : 0
  drawFrame(ctx, t)
}

function startLoop() {
  if (rafLoop) cancelAnimationFrame(rafLoop)
  rafLoop = null
  if (reduced.value || !visible) {
    drawSituational()
    return
  }
  const loop = (ts) => {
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

watch(reduced, () => startLoop())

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
  if (typeof IntersectionObserver !== 'undefined' && hero.value) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0] ? entries[0].isIntersecting : true
        startLoop()
      },
      { threshold: 0.04 }
    )
    io.observe(hero.value)
  }
  startLoop()
})

onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  if (rafScroll) cancelAnimationFrame(rafScroll)
  if (rafLoop) cancelAnimationFrame(rafLoop)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
  if (mqWide && mqWide.removeEventListener) mqWide.removeEventListener('change', onWideMq)
})
</script>

<template>
  <section ref="hero" class="hero" aria-labelledby="hero-title" @pointermove="onMove" @pointerleave="onLeave">
    <!-- 4-plane real-photo 3D depth stage — L1 photo, L2 canvas HUD, L3 staircase type, L4 meteorite cut-out -->
    <div class="hero-stage" aria-hidden="true">
      <div class="plane plane-l1" data-depth="-180" :style="l1Style">
        <img
          class="l1-img"
          :src="PHOTOS.heroDish"
          alt=""
          width="1920"
          height="1080"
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

    <div class="shell stair-wrap">
      <div class="stair">
        <!-- STEP 01 · L3 +40 px — OKAFOR · EXO -->
        <div class="step step-1" data-depth="40" :style="l3Style">
          <div class="step-riser">
            <span class="step-no mono">STEP 01</span>
            <span class="step-line" aria-hidden="true"></span>
            <span class="step-tag mono">OBSERVATORY</span>
          </div>

          <p class="hero-eyebrow mono">
            AURELIA RIDGE OBSERVATORY · ARS-9 · ATACAMA · 2,920 m
          </p>
          <h1 id="hero-title" class="hero-h1 display">
            <span class="h1-a">OKAFOR</span><br />
            <span class="h1-b"><i aria-hidden="true">·</i> EXO</span>
          </h1>
          <p class="hero-role">Dr. Amara Okafor — Chair of Astrobiology &amp; Exoplanet Science</p>
          <p class="hero-stand">
            Reading the air of distant worlds from a ridge above the Atacama — and teaching the
            students who will read the next thousand.
          </p>
          <div class="hero-cta">
            <a class="btn btn-coral" href="#/seminars" @click="playBlip(840)">
              Explore 12 seminars <span class="arr" aria-hidden="true">→</span>
            </a>
            <a class="btn btn-ghost" href="#/transit-lab" @click="playBlip(700)">Open the Transit Lab</a>
          </div>
          <p class="hero-meta mono">TERM 1968–69 · 12 SEMINARS · 4 TRACKS · 7 INSTRUMENTS · ONE RIDGE</p>
        </div>

        <!-- STEP 02 · observatory metadata -->
        <aside class="step step-2" aria-label="Observatory telemetry">
          <div class="step-riser">
            <span class="step-no mono">STEP 02</span>
            <span class="step-line" aria-hidden="true"></span>
            <span class="step-tag mono">TELEMETRY</span>
          </div>
          <div class="telemetry-card">
            <p class="tel-head mono">STATION TELEMETRY · CYCLE VI</p>
            <dl class="telemetry">
              <div class="tel-row">
                <dt class="mono">DISH · ARS-26</dt>
                <dd>26 m · 1.42 GHz</dd>
              </div>
              <div class="tel-row">
                <dt class="mono">SPECTROGRAPH</dt>
                <dd>IRIS-3 · 0.35–5.2 µm</dd>
              </div>
              <div class="tel-row">
                <dt class="mono">ALTITUDE</dt>
                <dd>2,920 m · 28°14′S 69°41′W</dd>
              </div>
              <div class="tel-row">
                <dt class="mono">DARK NIGHTS</dt>
                <dd>312 / yr · seeing 0.68″</dd>
              </div>
              <div class="tel-row">
                <dt class="mono">HEADLINE WORLD</dt>
                <dd>NWA 1968 · meteorite · 4.12 kg</dd>
              </div>
            </dl>
            <p class="tel-foot mono">
              <span class="tel-dot" aria-hidden="true"></span> DOME OPEN · NEXT TRANSIT 03:12 UT
            </p>
          </div>
        </aside>

        <!-- STEP 03 · L4 +145 px — rembg meteorite cut-out -->
        <figure class="step step-3" data-depth="145" :style="l4Style">
          <div class="step-riser">
            <span class="step-no mono">STEP 03</span>
            <span class="step-line" aria-hidden="true"></span>
            <span class="step-tag mono">SPECIMEN</span>
          </div>
          <div class="cut-wrap">
            <span class="cut-ring" aria-hidden="true"></span>
            <span class="cut-ring cut-ring--2" aria-hidden="true"></span>
            <span class="cut-axis" aria-hidden="true"></span>
            <img
              class="cut-img"
              :src="cutUrl"
              alt="Cut-out of a jagged iron-nickel meteorite specimen"
              width="618"
              height="1400"
              decoding="async"
            />
            <span class="cut-tag mono" aria-hidden="true">L4 · Z +145 px</span>
          </div>
          <figcaption class="cut-cap mono">FIG. 04 — METEORITE SPECIMEN · NWA 1968 · 4.12 kg</figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
