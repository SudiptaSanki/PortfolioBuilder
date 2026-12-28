<script setup>
import { ref, onMounted, onBeforeUnmount, watch } from 'vue'
import { Menu } from 'lucide-vue-next'
import { NAV_LINKS } from '../data/catalog.js'
import MobileMenu from './MobileMenu.vue'

const scrolled = ref(false)
const menuOpen = ref(false)
const activeId = ref('')

let sectionObserver = null
let onScroll = null

onMounted(() => {
  onScroll = () => {
    scrolled.value = window.scrollY > 16
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })

  if ('IntersectionObserver' in window) {
    const ids = NAV_LINKS.map((l) => l.href.slice(1))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    sectionObserver = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) activeId.value = en.target.id
        }
      },
      { rootMargin: '-42% 0px -52% 0px', threshold: 0 }
    )
    els.forEach((el) => sectionObserver.observe(el))
  }
})

watch(menuOpen, (open) => {
  document.documentElement.classList.toggle('menu-open', open)
})

onBeforeUnmount(() => {
  if (onScroll) window.removeEventListener('scroll', onScroll)
  if (sectionObserver) sectionObserver.disconnect()
  document.documentElement.classList.remove('menu-open')
})
</script>

<template>
  <header class="site-header" :class="{ 'is-scrolled': scrolled }">
    <div class="site-header__inner wrap">
      <a href="#top" class="wordmark" aria-label="Sola Coco — back to top">
        <svg class="wordmark__mark" viewBox="0 0 28 28" aria-hidden="true">
          <path d="M14 2.6c3.3 4 6.6 7.6 6.6 11.6a6.6 6.6 0 0 1-13.2 0C7.4 10.2 10.7 6.6 14 2.6z" fill="currentColor" />
          <circle cx="12.2" cy="15.4" r="1.9" fill="var(--ice, #f7fcff)" />
        </svg>
        <span class="wordmark__text">Sola Coco</span>
      </a>

      <nav class="site-nav" aria-label="Sections">
        <a
          v-for="link in NAV_LINKS"
          :key="link.href"
          :href="link.href"
          class="site-nav__link"
          :class="{ 'is-active': activeId === link.href.slice(1) }"
          :aria-current="activeId === link.href.slice(1) ? 'true' : undefined"
        >
          {{ link.label }}
        </a>
      </nav>

      <button type="button" class="menu-btn" aria-haspopup="dialog" :aria-expanded="menuOpen ? 'true' : 'false'" @click="menuOpen = true">
        <Menu :size="20" :stroke-width="1.9" aria-hidden="true" />
        <span>Menu</span>
      </button>
    </div>
  </header>

  <MobileMenu :open="menuOpen" @close="menuOpen = false" />
</template>
