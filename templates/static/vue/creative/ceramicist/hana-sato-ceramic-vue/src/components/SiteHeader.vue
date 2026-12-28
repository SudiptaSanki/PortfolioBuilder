<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['open-nav'])
const scrolled = ref(false)
let ticking = false

function onScroll() {
  if (ticking) return
  ticking = true
  requestAnimationFrame(() => {
    ticking = false
    scrolled.value = window.scrollY > 48
  })
}

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <a class="wordmark" href="#top">Hana Sato</a>
    <button
      class="works"
      type="button"
      aria-haspopup="dialog"
      aria-controls="works-drawer"
      @click="emit('open-nav')"
    >
      WORKS
    </button>
  </header>
</template>
