<script setup>
// Chronology 1894–2026: a scroll-linked spine. Scroll progress fills the line,
// lights each marker as the viewport reaches it, and reveals each entry once.
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { CHRONOLOGY } from '../data/estate.js'

const root = ref(null)
const fill = ref(0) // 0..1 across the timeline
const passed = ref(CHRONOLOGY.map(() => false))
const seen = ref(CHRONOLOGY.map(() => false)) // entries revealed once on scroll
let io = null
let raf = 0
const items = []

function onScroll() {
  if (raf) return
  raf = requestAnimationFrame(() => {
    raf = 0
    const el = root.value
    if (!el) return
    const r = el.getBoundingClientRect()
    const vh = window.innerHeight
    const anchor = vh * 0.58
    const total = r.height
    const p = total > 0 ? (anchor - r.top) / total : 0
    fill.value = Math.max(0, Math.min(1, p))
    // mark entries passed when their marker crosses the anchor
    items.forEach((node, i) => {
      if (!node) return
      const b = node.getBoundingClientRect()
      const hit = b.top + 24 <= anchor
      if (passed.value[i] !== hit) passed.value[i] = hit
    })
  })
}

let ro = null
onMounted(() => {
  io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return
      const idx = Number(en.target.dataset.tl)
      if (!Number.isNaN(idx)) seen.value[idx] = true
      else en.target.classList.add('is-in')
      io.unobserve(en.target)
    })
  }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
  if (root.value) root.value.querySelectorAll('.tl').forEach((n) => io.observe(n))
  // section header reveals use the static .reveal class
  const head = root.value && root.value.parentElement ? root.value.parentElement.querySelectorAll('.section__head.reveal') : []
  head.forEach((n) => io.observe(n))
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll)
  onScroll()
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (io) io.disconnect()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <section id="chronology" class="section chronology" aria-labelledby="chronology-title">
    <div class="wrap">
      <header class="section__head reveal">
        <div class="section__lead">
          <p class="section__kicker">Chronology</p>
          <h2 id="chronology-title" class="section__title">One estate, <em>132 years</em> of keeping it standing</h2>
        </div>
        <p class="section__intro">
          From the foundation stone of 1894 to the 2019 laser survey that drew the interactive hall above — the dates that shaped Ravenswood, and the moments the archive still argues about.
        </p>
      </header>

      <div ref="root" class="timeline">
        <div class="timeline__track" aria-hidden="true">
          <span class="timeline__fill" :style="{ transform: `scaleY(${fill})` }"></span>
        </div>
        <ol class="timeline__list">
          <li
            v-for="(e, i) in CHRONOLOGY"
            :key="e.year"
            :ref="(el) => (items[i] = el)"
            :data-tl="i"
            class="tl"
            :class="{ 'is-past': passed[i], 'is-in': seen[i], 'reveal': true }"
          >
            <div class="tl__year">
              <span class="tl__yearnum">{{ e.year }}</span>
              <span class="tl__tag">{{ e.tag }}</span>
            </div>
            <span class="tl__marker" aria-hidden="true"></span>
            <div class="tl__content">
              <h3 class="tl__title">{{ e.title }}</h3>
              <p class="tl__body">{{ e.body }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
