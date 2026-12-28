<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['done'])
const wavePath = ref(null)
const pctEl = ref(null)
const barEl = ref(null)

let raf = 0
let timers = []
let start = 0
let finished = false

function draw(p) {
  // p: 0 -> 1 over the calibration window
  const lock = Math.min(1, p / 0.78)
  const eased = 1 - Math.pow(1 - lock, 2.2)
  const noise = (1 - eased) * 26
  const amp = 10 + eased * 22
  let d = ''
  const steps = 84
  const w = 420
  const cy = 48
  for (let i = 0; i <= steps; i += 1) {
    const u = i / steps
    const x = u * w
    const edge = Math.sin(u * Math.PI) // taper the ends
    const sine = Math.sin(u * Math.PI * 2 * 5) * amp * edge
    const jitter =
      (Math.sin(i * 12.9898 + p * 91.7) * 43758.5453 % 1) * noise * edge +
      Math.sin(u * 37 + p * 63) * noise * 0.5 * edge
    const y = cy + sine + jitter
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)} `
  }
  if (wavePath.value) wavePath.value.setAttribute('d', d.trim())
  const pct = Math.min(100, Math.round(p * 100))
  if (pctEl.value) pctEl.value.textContent = `${String(pct).padStart(3, '0')}%`
  if (barEl.value) barEl.value.style.transform = `scaleX(${Math.max(0.02, p)})`
}

function frame(ts) {
  if (finished) return
  if (!start) start = ts
  const elapsed = ts - start
  const p = Math.min(1, elapsed / 480)
  draw(p)
  if (elapsed < 480) {
    raf = requestAnimationFrame(frame)
  }
}

onMounted(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduce) {
    finished = true
    emit('done')
    return
  }
  draw(0)
  raf = requestAnimationFrame(frame)
  timers.push(
    setTimeout(() => {
      const inner = document.querySelector('.preloader__inner')
      if (inner) inner.classList.add('is-leaving')
      const el = document.getElementById('preloader')
      if (el) el.classList.add('is-wiping')
    }, 500)
  )
  timers.push(
    setTimeout(() => {
      finished = true
      emit('done')
    }, 760)
  )
})

onBeforeUnmount(() => {
  finished = true
  if (raf) cancelAnimationFrame(raf)
  timers.forEach((t) => clearTimeout(t))
  timers = []
})
</script>

<template>
  <div id="preloader" class="preloader" data-testid="preloader" role="status" aria-live="polite" aria-label="Calibrating 440 hertz">
    <div class="preloader__shutter preloader__shutter--top"></div>
    <div class="preloader__shutter preloader__shutter--bottom"></div>
    <div class="preloader__inner">
      <div class="preloader__label">
        <span class="preloader__hz">440 Hz</span>
        <span class="preloader__sep">//</span>
        <span>CALIBRATING</span>
      </div>
      <svg class="preloader__scope" viewBox="0 0 420 96" aria-hidden="true">
        <g class="preloader__grid">
          <line v-for="n in 7" :key="'v' + n" :x1="n * 52.5" y1="0" :x2="n * 52.5" y2="96" />
          <line v-for="n in 3" :key="'h' + n" x1="0" :y1="n * 24" x2="420" :y2="n * 24" />
        </g>
        <line x1="0" y1="48" x2="420" y2="48" class="preloader__axis" />
        <path ref="wavePath" class="preloader__wave" d="" />
      </svg>
      <div class="preloader__meta">
        <span>OSC-1 · SINE LOCK</span>
        <span ref="pctEl">000%</span>
      </div>
      <div class="preloader__bar"><span ref="barEl"></span></div>
    </div>
  </div>
</template>
