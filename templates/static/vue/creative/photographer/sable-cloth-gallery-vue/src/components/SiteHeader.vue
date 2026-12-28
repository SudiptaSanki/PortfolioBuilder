<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'
import { openInquiry } from '../composables/useInquiry'

const props = defineProps({
  view: { type: String, required: true },
})

const { enabled, toggle, playTick } = useAudio()

const scrolled = ref(false)
const menuOpen = ref(false)
const burger = ref(null)

const DRAWER_SUBS = {
  gallery: 'Spin the barrel of eight 2026 sheets',
  editions: 'Twelve print editions — posters and cloth',
  lab: 'Set the tension, the mesh and the pull',
  studio: 'A two-press studio in Hudson, New York',
}

const solid = () => props.view !== 'gallery' || scrolled.value

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function openMenu() {
  menuOpen.value = true
  playTick(0.7)
  nextTick(() => {
    requestAnimationFrame(() => {
      const first = document.querySelector('#mobile-menu a.drawer-link')
      if (first) first.focus({ preventScroll: true })
    })
  })
}

function closeMenu(refocus = true) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (refocus && burger.value) burger.value.focus({ preventScroll: true })
}

function toggleMenu() {
  if (menuOpen.value) closeMenu()
  else openMenu()
}

function onNav() {
  playTick(0.5)
  if (menuOpen.value) closeMenu(false)
}

function onSound() {
  toggle()
}

function onKey(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    e.preventDefault()
    closeMenu()
  }
}

function onResize() {
  if (window.innerWidth >= 960 && menuOpen.value) closeMenu(false)
}

watch(
  () => props.view,
  () => closeMenu(false)
)

watch(menuOpen, (isOpen) => {
  document.body.classList.toggle('no-scroll', isOpen)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('no-scroll')
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-head" :class="{ 'is-solid': solid(), 'is-open': menuOpen }">
    <div class="head-in">
      <a class="brand" href="#/" aria-label="Sable & Cloth — home" @click="onNav">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 44 44" width="36" height="36" fill="none">
            <rect x="1" y="1" width="42" height="42" stroke="#8B5CF6" stroke-width="1.6" />
            <circle cx="22" cy="22" r="10.5" fill="#84CC16" />
            <rect x="9" y="19.5" width="26" height="5" fill="#0A0D1A" />
            <rect x="9" y="19.5" width="26" height="5" stroke="#0A0D1A" stroke-width="1" />
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">SABLE &amp; CLOTH</span>
          <span class="brand-sub">Poster &amp; textile print studio</span>
        </span>
      </a>

      <nav class="nav-desk" aria-label="Primary">
        <a
          v-for="r in ROUTES"
          :key="r.id"
          :href="r.hash"
          class="nav-link"
          :class="{ active: view === r.id }"
          :aria-current="view === r.id ? 'page' : undefined"
          @click="onNav"
        >{{ r.label }}</a>
      </nav>

      <div class="head-tools">
        <button
          type="button"
          class="sound-btn"
          :class="{ 'is-on': enabled }"
          :aria-pressed="enabled"
          aria-label="Toggle press-roller room tone and squeegee sound"
          data-sound-toggle
          @click="onSound"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path v-if="enabled" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path v-else d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <span class="sound-label">Press sound <b>{{ enabled ? 'on' : 'off' }}</b></span>
        </button>

        <button
          ref="burger"
          type="button"
          class="burger"
          :class="{ open: menuOpen }"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          data-burger
          @click="toggleMenu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <!-- Full-screen mobile drawer -->
  <div
    id="mobile-menu"
    class="drawer"
    :class="{ open: menuOpen }"
    :aria-hidden="menuOpen ? 'false' : 'true'"
    :inert="!menuOpen"
    role="dialog"
    aria-modal="true"
    aria-label="Site menu"
  >
    <div class="drawer-in">
      <nav class="drawer-nav" aria-label="Mobile primary">
        <a
          v-for="r in ROUTES"
          :key="r.id"
          :href="r.hash"
          class="drawer-link"
          :class="{ active: view === r.id }"
          :aria-current="view === r.id ? 'page' : undefined"
          @click="onNav"
        >
          <span class="drawer-body">
            <span class="drawer-label">{{ r.label }}</span>
            <span class="drawer-sub">{{ DRAWER_SUBS[r.id] }}</span>
          </span>
          <span class="drawer-arrow" aria-hidden="true">→</span>
        </a>
      </nav>

      <div class="drawer-foot">
        <button type="button" class="drawer-sound" :class="{ 'is-on': enabled }" :aria-pressed="enabled" @click="toggle">
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path v-if="enabled" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            <path v-else d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
          </svg>
          <span>Press-roller sound — <b>{{ enabled ? 'on' : 'off' }}</b></span>
        </button>
        <button type="button" class="drawer-inquire" @click="closeMenu(false); openInquiry('general')">Start an inquiry</button>
        <p class="drawer-addr">Studio 7, 238 Warren Street · Hudson, NY 12534</p>
      </div>
    </div>
  </div>
</template>
