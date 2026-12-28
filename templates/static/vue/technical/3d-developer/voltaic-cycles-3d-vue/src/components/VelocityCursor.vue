<script setup>
// Aerodynamic velocity-trail cursor (desktop, fine pointer, motion allowed).
// A volt dot, a lagging ring that grows over controls, and a tapered
// blue→volt slipstream that fades within ~220 ms. Fully pointer-events: none.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const active = ref(false)
const canvasEl = ref(null)

let ctx = null
let raf = 0
let dpr = 1
let w = 0
let h = 0
let px = -100
let py = -100
let lastT = 0
let speed = 0
let ringX = -100
let ringY = -100
let ringR = 14
let pressed = false
let interactive = false
let textHover = false
let hidden = true
let trail = []
let htmlEl = null

function resize() {
  w = window.innerWidth
  h = window.innerHeight
  dpr = Math.min(window.devicePixelRatio || 1, 2)
  const c = canvasEl.value
  if (!c) return
  c.width = Math.round(w * dpr)
  c.height = Math.round(h * dpr)
  c.style.width = `${w}px`
  c.style.height = `${h}px`
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
}

function onMove(e) {
  const now = performance.now()
  const dt = Math.max(1, now - (lastT || now - 16))
  const dx = e.clientX - px
  const dy = e.clientY - py
  if (px > -50) {
    const v = Math.hypot(dx, dy) / dt
    speed += (v - speed) * 0.35
  }
  px = e.clientX
  py = e.clientY
  lastT = now
  hidden = false
  trail.push({ x: px, y: py, t: now })
  if (trail.length > 40) trail.shift()
  const t = e.target
  interactive = !!(t && t.closest && t.closest('a, button, input, select, textarea, label, summary, [role="button"], dialog'))
  textHover = !!(t && t.closest && t.closest('input, textarea'))
}
function onDown() {
  pressed = true
}
function onUp() {
  pressed = false
}
function onLeave() {
  hidden = true
}

function draw(now) {
  raf = requestAnimationFrame(draw)
  const c = canvasEl.value
  if (!c || !ctx) return
  ctx.clearRect(0, 0, w, h)
  if (hidden) return

  // prune old trail points
  trail = trail.filter((p) => now - p.t < 230)
  const isText = textHover

  // lagging ring
  ringX += (px - ringX) * 0.2
  ringY += (py - ringY) * 0.2
  const targetR = pressed ? 9 : interactive ? 21 : 13
  ringR += (targetR - ringR) * 0.22

  // — slipstream trail —
  if (trail.length > 1 && !isText) {
    ctx.save()
    ctx.globalCompositeOperation = 'lighter'
    ctx.lineCap = 'round'
    const n = trail.length
    const passes = [
      { k: 1.9, alpha: 0.1, color: '#3B82F6' },
      { k: 1.25, alpha: 0.2, color: '#3B82F6' },
      { k: 0.72, alpha: 0.42, color: '#C6FF3D' },
    ]
    for (const pass of passes) {
      for (let i = 1; i < n; i++) {
        const a = trail[i - 1]
        const b = trail[i]
        const age = 1 - (now - b.t) / 230
        if (age <= 0) continue
        const f = i / n
        const width = Math.max(0.4, (0.4 + speed * 16) * f * pass.k)
        ctx.globalAlpha = pass.alpha * age * f
        ctx.strokeStyle = pass.color
        ctx.lineWidth = width
        ctx.beginPath()
        ctx.moveTo(a.x, a.y)
        ctx.lineTo(b.x, b.y)
        ctx.stroke()
      }
    }
    ctx.restore()
  }

  if (isText) return

  // — velocity streaks behind the dot —
  if (trail.length > 3) {
    const old = trail[Math.max(0, trail.length - 6)]
    const vx = px - old.x
    const vy = py - old.y
    if (Math.hypot(vx, vy) > 2) {
      ctx.save()
      ctx.strokeStyle = 'rgba(198,255,61,0.5)'
      ctx.lineWidth = 1
      for (let k = -1; k <= 1; k++) {
        const nx = -vy * 0.12 * k
        const ny = vx * 0.12 * k
        ctx.beginPath()
        ctx.moveTo(px + nx, py + ny)
        ctx.lineTo(px + nx + vx * 1.8, py + ny + vy * 1.8)
        ctx.stroke()
      }
      ctx.restore()
    }
  }

  // — lagging ring —
  ctx.save()
  ctx.strokeStyle = interactive ? 'rgba(198,255,61,0.9)' : 'rgba(248,250,252,0.55)'
  ctx.lineWidth = interactive ? 1.8 : 1.2
  ctx.beginPath()
  ctx.arc(ringX, ringY, ringR, 0, Math.PI * 2)
  ctx.stroke()
  // four aerodynamic tick marks on the ring
  ctx.strokeStyle = 'rgba(59,130,246,0.85)'
  ctx.lineWidth = 1.4
  for (let k = 0; k < 4; k++) {
    const a = (k * Math.PI) / 2 + now * 0.0006
    ctx.beginPath()
    ctx.moveTo(ringX + Math.cos(a) * (ringR + 3), ringY + Math.sin(a) * (ringR + 3))
    ctx.lineTo(ringX + Math.cos(a) * (ringR + (interactive ? 8 : 6)), ringY + Math.sin(a) * (ringR + (interactive ? 8 : 6)))
    ctx.stroke()
  }
  ctx.restore()

  // — leading dot —
  ctx.save()
  ctx.shadowColor = '#C6FF3D'
  ctx.shadowBlur = 14
  ctx.fillStyle = '#C6FF3D'
  ctx.beginPath()
  ctx.arc(px, py, pressed ? 3.2 : 4, 0, Math.PI * 2)
  ctx.fill()
  ctx.restore()
}

let mqFine = null
let mqReduce = null

function activate() {
  if (active.value) return
  if (!(mqFine?.matches && !mqReduce?.matches)) return
  active.value = true
  htmlEl?.classList.add('vc-cursor-on')
}

function evaluate() {
  if (mqFine?.matches && !mqReduce?.matches) activate()
}

onMounted(() => {
  htmlEl = document.documentElement
  mqFine = window.matchMedia('(pointer: fine)')
  mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
  const enable = () => {
    mqFine = window.matchMedia('(pointer: fine)')
    mqReduce = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (mqFine.matches && !mqReduce.matches) activate()
  }
  enable()
  mqFine.addEventListener?.('change', evaluate)
  if (!active.value) return
  requestAnimationFrame(() => {
    ctx = canvasEl.value?.getContext('2d') || null
    resize()
    window.addEventListener('resize', resize, { passive: true })
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    window.addEventListener('pointerup', onUp, { passive: true })
    window.addEventListener('pointercancel', onUp, { passive: true })
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(draw)
  })
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  window.removeEventListener('resize', resize)
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerdown', onDown)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
  document.documentElement.removeEventListener('pointerleave', onLeave)
  mqFine?.removeEventListener?.('change', evaluate)
  htmlEl?.classList.remove('vc-cursor-on')
})
</script>

<template>
  <canvas v-if="active" ref="canvasEl" class="vc-cursor" aria-hidden="true"></canvas>
</template>
