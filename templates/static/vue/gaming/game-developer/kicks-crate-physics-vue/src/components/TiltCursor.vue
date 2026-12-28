<script setup>
// Tilt-angle badge cursor — desktop / fine-pointer only, off under reduced motion.
// A sticker badge that leans with pointer velocity and reads out its tilt angle.
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  // id of the merchandising object under the pointer (from the drop floor)
  hoverId: { type: String, default: null },
  // true while the drop floor is being grabbed
  dragging: { type: Boolean, default: false },
})

const enabled = ref(false)
const visible = ref(false)
const overInteractive = ref(false)
const pressed = ref(false)
const tilt = ref(0)
const fall = ref(0)

const pos = { x: -100, y: -100 }
const target = { x: -100, y: -100 }
const ring = { x: -100, y: -100 }

const root = ref(null)
const ringEl = ref(null)

let raf = 0
let lastX = 0
let lastY = 0
let vx = 0
let vy = 0

const mode = computed(() => {
  if (props.dragging) return 'drag'
  if (props.hoverId) return 'open'
  if (overInteractive.value) return 'go'
  return 'idle'
})

const label = computed(() => {
  if (mode.value === 'drag') return 'DROP'
  if (mode.value === 'open') return 'OPEN'
  if (mode.value === 'go') return 'GO'
  return 'K&C'
})

const tiltText = computed(() => {
  const t = Math.round(tilt.value)
  return `${t >= 0 ? '+' : '−'}${String(Math.abs(t)).padStart(2, '0')}°`
})

// the angle readout only shows while the badge is actually tilting
const showReadout = computed(() => Math.abs(tilt.value) > 2.5 || Math.abs(fall.value) > 2)

function isInteractive(el) {
  if (!el || !el.closest) return false
  return !!el.closest('a, button, [role="button"], input, textarea, select, summary, label, dialog')
}

function onMove(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  target.x = e.clientX
  target.y = e.clientY
  visible.value = true
  overInteractive.value = isInteractive(e.target)
}

function onDown(e) {
  if (e.pointerType && e.pointerType !== 'mouse') return
  pressed.value = true
  overInteractive.value = isInteractive(e.target)
}

function onUp() {
  pressed.value = false
}

function onLeave() {
  visible.value = false
}

function loop() {
  if (!enabled.value) return
  const dx = target.x - pos.x
  const dy = target.y - pos.y
  pos.x += dx * 0.26
  pos.y += dy * 0.26
  ring.x += (target.x - ring.x) * 0.12
  ring.y += (target.y - ring.y) * 0.12

  vx = vx * 0.82 + (target.x - lastX) * 0.18
  vy = vy * 0.82 + (target.y - lastY) * 0.18
  lastX = target.x
  lastY = target.y

  const wantTilt = Math.max(-30, Math.min(30, vx * 1.5))
  const wantFall = Math.max(-14, Math.min(14, -vy * 0.7))
  tilt.value = tilt.value * 0.8 + wantTilt * 0.2
  fall.value = fall.value * 0.8 + wantFall * 0.2

  if (root.value) {
    root.value.style.transform = `translate3d(${pos.x.toFixed(1)}px, ${pos.y.toFixed(1)}px, 0) rotate(${tilt.value.toFixed(2)}deg) skewY(${fall.value.toFixed(2)}deg)`
  }
  if (ringEl.value) {
    ringEl.value.style.transform = `translate3d(${(ring.x - pos.x).toFixed(1)}px, ${(ring.y - pos.y).toFixed(1)}px, 0)`
  }
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (!fine || reduced) return
  enabled.value = true
  document.documentElement.classList.add('tilt-cursor-on')
  window.addEventListener('pointermove', onMove, { passive: true })
  window.addEventListener('pointerdown', onDown, { passive: true })
  window.addEventListener('pointerup', onUp, { passive: true })
  window.addEventListener('pointercancel', onUp, { passive: true })
  document.addEventListener('mouseleave', onLeave)
  raf = requestAnimationFrame(loop)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  document.documentElement.classList.remove('tilt-cursor-on')
  window.removeEventListener('pointermove', onMove)
  window.removeEventListener('pointerdown', onDown)
  window.removeEventListener('pointerup', onUp)
  window.removeEventListener('pointercancel', onUp)
  document.removeEventListener('mouseleave', onLeave)
})
</script>

<template>
  <div
    v-if="enabled"
    class="cursor"
    :class="[{ 'is-visible': visible, 'is-pressed': pressed }, 'cursor--' + mode]"
    aria-hidden="true"
  >
    <div ref="root" class="cursor__mover">
      <div ref="ringEl" class="cursor__ring"></div>
      <div class="cursor__badge">
        <span class="cursor__label">{{ label }}</span>
      </div>
      <div class="cursor__readout" :class="{ 'is-on': showReadout }">TILT {{ tiltText }}</div>
    </div>
  </div>
</template>
