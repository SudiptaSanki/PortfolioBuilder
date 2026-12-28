<script setup>
// Spray-paint shutter stencil preloader — short (~1.1 s), skipped entirely
// under prefers-reduced-motion by App.vue.
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['done'])
const pct = ref(0)
let raf = 0
let start = 0
let finished = false
const DURATION = 900
const HOLD = 180

function tick(now) {
  if (!start) start = now
  const t = Math.min(1, (now - start) / DURATION)
  // stepped, spray-like progress rather than a smooth bar
  const eased = 1 - Math.pow(1 - t, 2)
  pct.value = Math.round(eased * 100)
  if (t < 1) {
    raf = requestAnimationFrame(tick)
  } else {
    pct.value = 100
    setTimeout(finish, HOLD)
  }
}

function finish() {
  if (finished) return
  finished = true
  emit('done')
}

onMounted(() => {
  raf = requestAnimationFrame(tick)
})
onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
})
</script>

<template>
  <div class="preloader" role="status" aria-live="polite" aria-label="Spraying the shutter stencil">
    <div class="preloader__slats" aria-hidden="true"></div>

    <div class="preloader__stage" aria-hidden="true">
      <div class="preloader__tag">
        <span>STENCIL 01</span>
        <span class="preloader__dot"></span>
        <span>SPRAYING</span>
      </div>

      <div class="preloader__mark">
        <span class="preloader__word preloader__word--a">KICKS</span>
        <span class="preloader__amp">&amp;</span>
        <span class="preloader__word preloader__word--b">CRATE</span>
      </div>
      <div class="preloader__sub">STREETWEAR &amp; POP-UP MERCH COLLECTIVE · EST. 2019</div>

      <div class="preloader__bar">
        <i :style="{ width: pct + '%' }"></i>
      </div>
      <div class="preloader__meta">
        <span>ROLLING UP THE SHUTTER</span>
        <span>{{ String(pct).padStart(3, '0') }}%</span>
      </div>
    </div>

    <div class="preloader__floor" aria-hidden="true"></div>
  </div>
</template>
