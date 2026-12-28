<script setup>
// Quiet header: one wordmark top-left, one MENU button top-right.
// Links, bag inquiry and pop-up booking live inside the menu drawer.
import { ref, watch, nextTick, onMounted, onBeforeUnmount } from 'vue'

const props = defineProps({
  bagCount: { type: Number, default: 0 },
})
const emit = defineEmits(['open-inquiry'])

const LINKS = [
  { id: 'floor', label: 'DROP FLOOR', n: '01' },
  { id: 'pop-ups', label: 'POP-UPS', n: '02' },
  { id: 'lookbook', label: 'LOOKBOOK', n: '03' },
  { id: 'wholesale', label: 'WHOLESALE', n: '04' },
]

const menuOpen = ref(false)
const menuBtn = ref(null)
const firstLink = ref(null)

const reduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: reduced() ? 'auto' : 'smooth', block: 'start' })
  if (history.replaceState) history.replaceState(null, '', '#' + id)
}

function onNavClick(e, id) {
  e.preventDefault()
  menuOpen.value = false
  goTo(id)
}

watch(menuOpen, async (open) => {
  document.documentElement.classList.toggle('menu-open', open)
  if (open) {
    await nextTick()
    firstLink.value?.focus()
  } else {
    menuBtn.value?.focus()
  }
})

function onKey(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    e.preventDefault()
    menuOpen.value = false
  }
}

function onResize() {
  if (window.innerWidth > 960 && menuOpen.value) menuOpen.value = false
}

onMounted(() => {
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.documentElement.classList.remove('menu-open')
})
</script>

<template>
  <header class="site-header">
    <a class="brand" href="#floor" aria-label="Kicks & Crate — back to the drop floor" @click.prevent="onNavClick($event, 'floor')">
      <span class="brand__mark" aria-hidden="true">K&amp;C</span>
      <span class="brand__name">KICKS &amp; CRATE</span>
    </a>

    <button
      ref="menuBtn"
      type="button"
      class="menu-btn"
      :class="{ 'is-open': menuOpen }"
      :aria-expanded="menuOpen"
      aria-controls="site-menu"
      aria-label="Open menu"
      @click="menuOpen = !menuOpen"
    >
      <span class="menu-btn__label">MENU</span>
      <span class="menu-btn__lines" aria-hidden="true"><i></i><i></i></span>
      <span v-if="bagCount > 0" class="menu-btn__bag">{{ bagCount }}</span>
    </button>

    <Transition name="menu">
      <div v-if="menuOpen" class="menu" @click.self="menuOpen = false">
        <aside id="site-menu" class="menu__panel" role="dialog" aria-modal="true" aria-label="Site menu">
          <div class="menu__bar">
            <span class="menu__tag">KICKS &amp; CRATE</span>
            <button type="button" class="menu__close" aria-label="Close menu" @click="menuOpen = false">×</button>
          </div>

          <nav class="menu__nav" aria-label="Sections">
            <a
              v-for="(l, i) in LINKS"
              :key="l.id"
              :ref="i === 0 ? (el) => (firstLink = el) : undefined"
              class="menu__link"
              :href="'#' + l.id"
              @click="onNavClick($event, l.id)"
            >
              <span class="menu__n">{{ l.n }}</span>
              <span>{{ l.label }}</span>
              <span class="menu__arrow" aria-hidden="true">↘</span>
            </a>
          </nav>

          <div class="menu__foot">
            <button type="button" class="btn btn--acid menu__cta" @click="menuOpen = false; emit('open-inquiry', { type: 'host' })">
              BOOK A POP-UP
            </button>
            <button type="button" class="menu__bag" @click="menuOpen = false; emit('open-inquiry', { type: 'bag' })">
              BAG INQUIRY <span>{{ bagCount }}</span>
            </button>
            <p class="menu__note">NEXT STOP — LISBON · 13 FEB 2027</p>
          </div>
        </aside>
      </div>
    </Transition>
  </header>
</template>
