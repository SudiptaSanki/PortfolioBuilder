<script setup>
// Sticky gallery header: wordmark, five section links with live scroll-spy
// (aria-current="location" on the section in view). No clock, no badges.
import { ref, onMounted, onUnmounted } from 'vue'

defineProps({
  active: { type: String, default: 'work' },
})

const SECTIONS = [
  { id: 'work', label: 'Work' },
  { id: 'index', label: 'Index' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'contact', label: 'Contact' },
]

const scrolled = ref(false)
let ticking = false
let raf = 0

function measure() {
  ticking = false
  scrolled.value = (window.scrollY || 0) > 6
}
function onScroll() {
  if (ticking) return
  ticking = true
  raf = requestAnimationFrame(measure)
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  measure()
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  cancelAnimationFrame(raf)
})
</script>

<template>
  <header class="site-head" :class="{ 'is-scrolled': scrolled }">
    <a class="wordmark" href="#work" aria-label="Maison Varel, back to the top">
      <span class="wordmark-name">Maison Varel</span>
      <span class="wordmark-sub">Art direction &amp; still-life photography</span>
    </a>

    <nav class="site-nav" aria-label="Sections">
      <a
        v-for="s in SECTIONS"
        :key="s.id"
        :href="`#${s.id}`"
        class="nav-link"
        :class="{ 'is-active': active === s.id }"
        :aria-current="active === s.id ? 'location' : undefined"
        :data-nav="s.id"
      >
        {{ s.label }}
      </a>
    </nav>
  </header>
</template>
