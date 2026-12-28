<script setup>
// Telemetry speedometer preloader: 00 → 45 KM/H sweep, then a shutter wipe.
// Skipped entirely under prefers-reduced-motion (App never mounts it then).
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['done'])
const show = ref(true)
const exiting = ref(false)
const speed = ref(0)
const pct = ref(0)

let timer = 0
let start = 0
let timers = []
let finished = false

const SWEEP_MS = 620
const HOLD_MS = 70
const SHUTTER_MS = 420

function tick() {
  if (!start) start = performance.now()
  const t = Math.min(1, (performance.now() - start) / SWEEP_MS)
  const eased = 1 - Math.pow(1 - t, 3)
  speed.value = Math.round(eased * 45)
  pct.value = Math.round(eased * 100)
  if (t >= 1) {
    clearInterval(timer)
    timer = 0
    timers.push(
      setTimeout(() => {
        exiting.value = true
        timers.push(setTimeout(finish, SHUTTER_MS))
      }, HOLD_MS)
    )
  }
}

function finish() {
  if (finished) return
  finished = true
  show.value = false
  emit('done')
}

onMounted(() => {
  start = performance.now()
  tick()
  timer = setInterval(tick, 16)
  // Hard safety net: never hold the page for longer than 2.2 s.
  timers.push(setTimeout(finish, 2200))
})

onBeforeUnmount(() => {
  clearInterval(timer)
  timers.forEach(clearTimeout)
})

// Semicircle gauge: radius 92 centred at (120, 112). Arc length = π · 92 ≈ 289.
const ARC = Math.PI * 92
const dashOffset = () => ARC * (1 - Math.min(1, speed.value / 45))
const needleAngle = () => -90 + (speed.value / 45) * 180
</script>

<template>
  <div v-if="show" id="preloader" class="preloader" :class="{ 'is-exiting': exiting }" aria-hidden="true">
    <div class="preloader__inner">
      <div class="preloader__top mono">
        <span>VOLTAIC CYCLES — SYSTEMS CHECK</span>
        <span>V—01 / 2026</span>
      </div>

      <div class="preloader__dial">
        <svg viewBox="0 0 240 140" fill="none">
          <!-- gauge tracks -->
          <path d="M 28 112 A 92 92 0 0 1 212 112" stroke="rgba(248,250,252,0.14)" stroke-width="2" />
          <path d="M 54 112 A 66 66 0 0 1 186 112" stroke="rgba(248,250,252,0.08)" stroke-width="1" />
          <!-- tick marks -->
          <g stroke="#98A1B2" stroke-width="1.6" opacity="0.8">
            <line v-for="i in 19" :key="i" :x1="120 + Math.cos(((180 + (i - 1) * 10) * Math.PI) / 180) * 84"
              :y1="112 + Math.sin(((180 + (i - 1) * 10) * Math.PI) / 180) * 84"
              :x2="120 + Math.cos(((180 + (i - 1) * 10) * Math.PI) / 180) * (i % 3 === 1 ? 76 : 79)"
              :y2="112 + Math.sin(((180 + (i - 1) * 10) * Math.PI) / 180) * (i % 3 === 1 ? 76 : 79)" />
          </g>
          <!-- progress arc -->
          <path d="M 28 112 A 92 92 0 0 1 212 112" stroke="#C6FF3D" stroke-width="5" stroke-linecap="round"
            :stroke-dasharray="ARC" :stroke-dashoffset="dashOffset()" />
          <!-- inner blue accent -->
          <path d="M 54 112 A 66 66 0 0 1 186 112" stroke="#3B82F6" stroke-width="1.5" opacity="0.75"
            :stroke-dasharray="Math.PI * 66" :stroke-dashoffset="Math.PI * 66 * (1 - speed / 45)" />
          <!-- needle -->
          <g :transform="`rotate(${needleAngle()} 120 112)`">
            <line x1="120" y1="112" x2="120" y2="34" stroke="#F8FAFC" stroke-width="1.6" />
            <circle cx="120" cy="34" r="4" fill="#C6FF3D" />
          </g>
          <circle cx="120" cy="112" r="7" fill="#08090C" stroke="#F8FAFC" stroke-width="1.5" />
        </svg>

        <div class="preloader__num">
          <span>{{ String(speed).padStart(2, '0') }}</span>
          <small class="mono">KM/H</small>
        </div>
      </div>

      <div class="preloader__meta mono">
        <span>HUB MOTOR · 95 NM</span>
        <span>PACK · 540 WH</span>
        <span>{{ pct }}%</span>
      </div>
      <div class="preloader__bar"><i :style="{ width: `${pct}%` }"></i></div>
    </div>

    <div class="preloader__shutter preloader__shutter--l"></div>
    <div class="preloader__shutter preloader__shutter--r"></div>
  </div>
</template>
