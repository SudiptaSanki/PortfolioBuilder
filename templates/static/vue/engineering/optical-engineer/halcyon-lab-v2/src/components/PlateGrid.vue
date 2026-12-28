<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { plates } from '../data/archive.js'

const emit = defineEmits(['open'])
const sectionEl = ref(null)
let io = null
let items = []
let scrollRaf = 0

function reduced() {
  return window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Reveal every plate that has entered (or already passed above) the viewport,
// so anchor jumps and End-key scrolls never leave skipped plates hidden.
function sweep() {
  scrollRaf = 0
  const vh = window.innerHeight || 800
  items.forEach((node) => {
    if (node.classList.contains('is-in')) return
    const r = node.getBoundingClientRect()
    if (r.top < vh * 0.95) {
      node.classList.add('is-in')
      if (io) io.unobserve(node)
    }
  })
}

function onScroll() {
  if (!scrollRaf) scrollRaf = requestAnimationFrame(sweep)
}

onMounted(() => {
  const el = sectionEl.value
  if (!el) return
  items = Array.from(el.querySelectorAll('.reveal'))
  if (typeof IntersectionObserver === 'undefined' || reduced()) {
    items.forEach((node) => node.classList.add('is-in'))
    return
  }
  io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in')
          io.unobserve(entry.target)
        }
      })
      sweep()
    },
    { threshold: 0.04, rootMargin: '0px 0px -2% 0px' },
  )
  items.forEach((node) => io.observe(node))
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  requestAnimationFrame(sweep)
})

onBeforeUnmount(() => {
  if (io) io.disconnect()
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (scrollRaf) cancelAnimationFrame(scrollRaf)
})
</script>

<template>
  <section id="plates" ref="sectionEl" class="plates-section" aria-labelledby="plates-title">
    <header class="plates-head reveal">
      <div class="plates-head-l">
        <p class="eyebrow"><span class="eyebrow-rule" aria-hidden="true"></span>The Archive — 2024 / 26</p>
        <h2 id="plates-title" class="plates-title">Six plates from the <em>optical bench.</em></h2>
      </div>
      <p class="plates-hint">
        <span class="hint-mark" aria-hidden="true">↗</span>
        Select a plate to inspect
      </p>
    </header>

    <ol class="plate-grid">
      <li
        v-for="(p, i) in plates"
        :key="p.slug"
        class="plate-cell reveal"
        :class="`cell-${i + 1}`"
        :style="{ '--reveal-delay': `${80 + i * 70}ms` }"
      >
        <button
          type="button"
          class="plate"
          :style="{ aspectRatio: p.ratio }"
          :aria-label="`Inspect plate ${p.id}: ${p.title}, ${p.year} — ${p.material}`"
          @click="emit('open', i)"
        >
          <img
            class="plate-img"
            :src="p.img"
            :alt="p.alt"
            :width="p.width"
            :height="p.height"
            decoding="async"
            draggable="false"
          />
          <span class="plate-scrim" aria-hidden="true"></span>
          <span class="plate-index">{{ p.id }}</span>
          <span class="plate-cta" aria-hidden="true">Inspect <span class="plate-cta-arrow">↗</span></span>
          <span class="plate-meta">
            <span class="plate-title">{{ p.title }}</span>
            <span class="plate-sub">{{ p.year }} · {{ p.tag }}</span>
          </span>
        </button>
      </li>
    </ol>
  </section>
</template>
