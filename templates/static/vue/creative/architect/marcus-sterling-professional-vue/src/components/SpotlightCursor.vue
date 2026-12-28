<script setup>
// Spotlight / radial-illumination cursor over the dark blueprint surfaces.
// A fixed radial amber-cool glow + ring dot follow the pointer with a soft
// lerp. Enabled only for fine, hovering pointers without reduced-motion; over
// light sections ([data-zone="light"]) the glow fades out. Never intercepts
// pointer events and never contributes to layout or overflow.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const root = ref(null)
const dot = ref(null)

let enabled = false
let raf = 0
let tx = 0
let ty = 0
let gx = 0
let gy = 0
let dx = 0
let dy = 0
let zone = 'dark'
let active = false

function onMove(e) {
  if (!enabled) return
  tx = e.clientX
  ty = e.clientY
  const el = e.target instanceof Element ? e.target : null
  const z = el?.closest?.('[data-zone]')?.getAttribute('data-zone') || 'dark'
  zone = z
  if (!active) {
    active = true
    gx = tx
    gy = ty
    dx = tx
    dy = ty
    root.value?.classList.add('is-on')
  }
  const interactive = !!el?.closest?.('a, button, [role="button"], input, select, textarea, summary')
  dot.value?.classList.toggle('is-link', interactive)
  if (!raf) raf = requestAnimationFrame(tick)
}

function onLeave() {
  active = false
  root.value?.classList.remove('is-on')
}

function tick() {
  raf = 0
  gx += (tx - gx) * 0.34
  gy += (ty - gy) * 0.34
  dx += (tx - dx) * 0.55
  dy += (ty - dy) * 0.55
  const r = root.value
  if (r) {
    r.style.setProperty('--sx', gx.toFixed(1) + 'px')
    r.style.setProperty('--sy', gy.toFixed(1) + 'px')
    r.classList.toggle('is-light', zone === 'light')
  }
  if (dot.value) {
    dot.value.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`
  }
  if (Math.abs(tx - gx) > 0.4 || Math.abs(ty - gy) > 0.4 || Math.abs(tx - dx) > 0.3 || Math.abs(ty - dy) > 0.3) {
    raf = requestAnimationFrame(tick)
  }
}

function setup() {
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  enabled = fine && !reduce
  if (!enabled) {
    root.value?.classList.remove('is-on')
  }
}

function onPrefsChange() {
  setup()
  if (root.value) root.value.classList.remove('is-on')
}

onMounted(() => {
  setup()
  window.addEventListener('pointermove', onMove, { passive: true })
  document.addEventListener('pointerleave', onLeave)
  window.addEventListener('blur', onLeave)
  window.matchMedia('(hover: hover) and (pointer: fine)').addEventListener?.('change', onPrefsChange)
  window.matchMedia('(prefers-reduced-motion: reduce)').addEventListener?.('change', onPrefsChange)
})

onBeforeUnmount(() => {
  window.removeEventListener('pointermove', onMove)
  document.removeEventListener('pointerleave', onLeave)
  window.removeEventListener('blur', onLeave)
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <div ref="root" class="spot" aria-hidden="true">
    <div class="spot__glow"></div>
    <div ref="dot" class="spot__dot"></div>
  </div>
</template>

<style scoped>
.spot {
  position: fixed;
  inset: 0;
  z-index: 70;
  pointer-events: none;
  contain: strict;
  overflow: hidden;
}

.spot__glow {
  position: absolute;
  inset: 0;
  opacity: 0;
  transition: opacity 0.5s ease;
  background: radial-gradient(
    460px circle at var(--sx, 50vw) var(--sy, 50vh),
    rgba(245, 158, 11, 0.13) 0%,
    rgba(96, 150, 255, 0.07) 34%,
    rgba(6, 12, 26, 0) 66%
  );
  mix-blend-mode: screen;
}

.spot.is-on .spot__glow {
  opacity: 1;
}

.spot.is-light .spot__glow {
  opacity: 0;
}

.spot__dot {
  position: absolute;
  top: -15px;
  left: -15px;
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 1px solid rgba(245, 158, 11, 0.85);
  box-shadow: 0 0 18px rgba(245, 158, 11, 0.35), inset 0 0 10px rgba(245, 158, 11, 0.14);
  opacity: 0;
  transition: opacity 0.35s ease, width 0.25s var(--ease), height 0.25s var(--ease), top 0.25s var(--ease),
    left 0.25s var(--ease), background-color 0.25s ease, border-color 0.25s ease;
  will-change: transform;
}

.spot__dot::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 4px;
  height: 4px;
  margin: -2px 0 0 -2px;
  border-radius: 50%;
  background: var(--amber-bright, #fbbf24);
  box-shadow: 0 0 10px rgba(251, 191, 36, 0.9);
}

.spot.is-on .spot__dot {
  opacity: 1;
}

.spot.is-light .spot__dot {
  border-color: rgba(180, 83, 9, 0.7);
  box-shadow: none;
}

.spot.is-light .spot__dot::after {
  background: #b45309;
  box-shadow: none;
}

.spot__dot.is-link {
  top: -24px;
  left: -24px;
  width: 48px;
  height: 48px;
  border-color: rgba(251, 191, 36, 0.95);
  background: rgba(245, 158, 11, 0.08);
}

@media (hover: none), (pointer: coarse), (prefers-reduced-motion: reduce) {
  .spot {
    display: none;
  }
}
</style>
