<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'

const props = defineProps({
  seed: { type: Number, default: 1 },
  label: { type: String, default: 'Cue waveform' },
  compact: { type: Boolean, default: false },
})

const canvasEl = ref(null)
let ctx = null
let raf = 0
let ro = null
let io = null
let visible = true
let reduced = false
let started = 0
let w = 0
let h = 0
let dpr = 1

function mulberry32(a) {
  return function () {
    let t = (a += 0x6d2b79f5)
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function resize() {
  const c = canvasEl.value
  if (!c) return
  const rect = c.getBoundingClientRect()
  w = Math.max(2, Math.round(rect.width))
  h = Math.max(2, Math.round(rect.height))
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  draw(reduced ? 0 : (performance.now() - started) / 1000)
}

function buildPath(t) {
  const rng = mulberry32(props.seed * 7919 + 104729)
  const f1 = 1.8 + rng() * 2.6
  const f2 = 5.2 + rng() * 4.8
  const f3 = 11 + rng() * 8
  const p1 = rng() * Math.PI * 2
  const p2 = rng() * Math.PI * 2
  const p3 = rng() * Math.PI * 2
  const a1 = 0.4 + rng() * 0.18
  const a2 = 0.16 + rng() * 0.14
  const a3 = 0.06 + rng() * 0.08
  const dir = rng() > 0.5 ? 1 : -1
  const pts = []
  const step = Math.max(1.5, w / 220)
  for (let x = 0; x <= w; x += step) {
    const u = x / w
    const env = Math.pow(Math.sin(Math.min(1, Math.max(0, u)) * Math.PI), 0.55) * (0.82 + 0.18 * Math.sin(u * 19 + props.seed))
    const v =
      Math.sin(u * 2 * Math.PI * f1 + p1 + t * 1.1 * dir) * a1 +
      Math.sin(u * 2 * Math.PI * f2 + p2 - t * 1.5 * dir) * a2 +
      Math.sin(u * 2 * Math.PI * f3 + p3 + t * 2.1) * a3 +
      Math.sin(u * 2 * Math.PI * (f2 * 1.93) + t * 0.8) * 0.05
    pts.push([x, h / 2 - v * env * h * 0.44])
  }
  return pts
}

function draw(t) {
  if (!ctx || w < 2) return
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  ctx.clearRect(0, 0, w, h)

  // grid
  ctx.strokeStyle = 'rgba(244,244,245,0.07)'
  ctx.lineWidth = 1
  const cols = Math.max(6, Math.round(w / 38))
  for (let i = 1; i < cols; i += 1) {
    const x = Math.round((i / cols) * w) + 0.5
    ctx.beginPath()
    ctx.moveTo(x, 0)
    ctx.lineTo(x, h)
    ctx.stroke()
  }
  ctx.strokeStyle = 'rgba(244,244,245,0.14)'
  ctx.beginPath()
  ctx.moveTo(0, Math.round(h / 2) + 0.5)
  ctx.lineTo(w, Math.round(h / 2) + 0.5)
  ctx.stroke()

  const pts = buildPath(t)
  if (pts.length < 2) return

  // soft fill between wave and centre line
  const fill = ctx.createLinearGradient(0, 0, w, 0)
  fill.addColorStop(0, 'rgba(139,92,246,0.20)')
  fill.addColorStop(0.55, 'rgba(34,211,238,0.20)')
  fill.addColorStop(1, 'rgba(244,244,245,0.06)')
  ctx.beginPath()
  ctx.moveTo(pts[0][0], h / 2)
  for (const p of pts) ctx.lineTo(p[0], p[1])
  ctx.lineTo(pts[pts.length - 1][0], h / 2)
  ctx.closePath()
  ctx.fillStyle = fill
  ctx.fill()

  // glow stroke + crisp stroke
  const stroke = ctx.createLinearGradient(0, 0, w, 0)
  stroke.addColorStop(0, '#8B5CF6')
  stroke.addColorStop(0.6, '#22D3EE')
  stroke.addColorStop(1, '#F4F4F5')
  ctx.lineJoin = 'round'
  ctx.lineCap = 'round'
  ctx.beginPath()
  pts.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])))
  ctx.strokeStyle = 'rgba(34,211,238,0.16)'
  ctx.lineWidth = props.compact ? 5 : 7
  ctx.stroke()
  ctx.strokeStyle = stroke
  ctx.lineWidth = props.compact ? 1.6 : 2.2
  ctx.stroke()

  if (!reduced) {
    // playhead
    const ph = ((t * 0.16) % 1) * w
    ctx.strokeStyle = 'rgba(244,244,245,0.5)'
    ctx.lineWidth = 1
    ctx.beginPath()
    ctx.moveTo(ph, 4)
    ctx.lineTo(ph, h - 4)
    ctx.stroke()
    ctx.fillStyle = '#22D3EE'
    ctx.beginPath()
    ctx.arc(ph, 4, 2, 0, Math.PI * 2)
    ctx.fill()
  }
}

function loop(ts) {
  raf = requestAnimationFrame(loop)
  if (!visible || document.hidden) return
  draw((ts - started) / 1000)
}

watch(
  () => props.seed,
  () => {
    started = performance.now()
    draw(reduced ? 0 : 0.001)
  }
)

onMounted(() => {
  const c = canvasEl.value
  ctx = c.getContext('2d')
  reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  started = performance.now()
  if ('ResizeObserver' in window) {
    ro = new ResizeObserver(resize)
    ro.observe(c)
  }
  window.addEventListener('resize', resize)
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
      },
      { rootMargin: '8% 0px' }
    )
    io.observe(c)
  }
  resize()
  if (!reduced) {
    raf = requestAnimationFrame(loop)
  } else {
    draw(0)
  }
})

onBeforeUnmount(() => {
  if (raf) cancelAnimationFrame(raf)
  if (ro) ro.disconnect()
  if (io) io.disconnect()
  window.removeEventListener('resize', resize)
})
</script>

<template>
  <canvas ref="canvasEl" class="wave-canvas" :class="{ 'wave-canvas--compact': compact }" role="img" :aria-label="label"></canvas>
</template>
