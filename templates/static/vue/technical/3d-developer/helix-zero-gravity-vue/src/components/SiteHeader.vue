<template>
  <header ref="headerEl" class="site-header" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <div class="site-header__inner container">
      <a href="#top" class="brand" aria-label="Helix 6, back to top" @click="closeMenu">
        <svg class="brand__mark" viewBox="0 0 32 32" width="28" height="28" aria-hidden="true" focusable="false">
          <rect x="1" y="1" width="30" height="30" rx="9" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.5" />
          <path d="M8 22.5c0-5.5 16-5.2 16-11 0-2.4-2.6-4.2-8-4.2s-8 1.8-8 4.2" fill="none" stroke="var(--accent)" stroke-width="2.6" stroke-linecap="round" />
          <circle cx="16" cy="19.5" r="2.8" fill="var(--mint)" />
        </svg>
        <span class="brand__word">Helix 6</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <a href="#work">Work</a>
        <a href="#practice">Practice</a>
        <a href="#contact">Contact</a>
      </nav>

      <div class="site-header__actions">
        <button
          type="button"
          class="zg-toggle"
          role="switch"
          :aria-checked="zeroG ? 'true' : 'false'"
          aria-label="Zero gravity mode"
          data-testid="zero-g-toggle"
          @click="$emit('toggle-zero')"
        >
          <span class="zg-toggle__track" aria-hidden="true">
            <span class="zg-toggle__dot"></span>
          </span>
          <span class="zg-toggle__label">Zero gravity</span>
        </button>

        <button
          type="button"
          class="menu-btn"
          :aria-expanded="menuOpen ? 'true' : 'false'"
          aria-controls="mobile-menu"
          aria-label="Menu"
          data-testid="menu-btn"
          @click="menuOpen = !menuOpen"
        >
          <X v-if="menuOpen" :size="22" :stroke-width="1.75" aria-hidden="true" />
          <Menu v-else :size="22" :stroke-width="1.75" aria-hidden="true" />
        </button>
      </div>
    </div>

    <Transition name="menu">
      <nav v-if="menuOpen" id="mobile-menu" class="mobile-menu" aria-label="Mobile">
        <a href="#work" @click="closeMenu">Work</a>
        <a href="#practice" @click="closeMenu">Practice</a>
        <a href="#contact" @click="closeMenu">Contact</a>
      </nav>
    </Transition>
  </header>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Menu, X } from 'lucide-vue-next'

defineProps({
  zeroG: { type: Boolean, default: false },
})
defineEmits(['toggle-zero'])

const headerEl = ref(null)
const scrolled = ref(false)
const menuOpen = ref(false)

function onScroll() {
  scrolled.value = window.scrollY > 18
}
function closeMenu() {
  menuOpen.value = false
}
function onKey(e) {
  if (e.key === 'Escape' && menuOpen.value) closeMenu()
}
function onPointerDown(e) {
  if (!menuOpen.value) return
  if (headerEl.value && !headerEl.value.contains(e.target)) closeMenu()
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  document.addEventListener('pointerdown', onPointerDown)
})
onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  document.removeEventListener('pointerdown', onPointerDown)
})
</script>
