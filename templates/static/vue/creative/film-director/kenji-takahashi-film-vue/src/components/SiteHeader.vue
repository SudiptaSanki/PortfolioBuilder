<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

const emit = defineEmits(['open-index'])
const scrolled = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 28
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))

function goTop(e) {
  e.preventDefault()
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <a class="mark" href="#top" @click="goTop" aria-label="Kenji Takahashi, back to top">
      <span class="mark__dot" aria-hidden="true"></span>
      <span class="mark__name">Kenji Takahashi</span>
    </a>
    <button class="index-link" type="button" data-cursor="hot" @click="emit('open-index')">
      <span class="index-link__glyph" aria-hidden="true"></span>
      <span class="index-link__word">Index</span>
    </button>
  </header>
</template>
