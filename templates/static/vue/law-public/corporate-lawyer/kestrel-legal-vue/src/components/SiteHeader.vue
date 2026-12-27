<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  view: { type: String, required: true },
})

const { enabled, toggle, playGavel, playTick } = useAudio()

const scrolled = ref(false)
const menuOpen = ref(false)
const burger = ref(null)

const DRAWER_SUBS = {
  chambers: 'The stage, the benches & the live docket',
  precedents: 'Twelve case briefs across four benches',
  'royalty-lab': 'Test a licence split before you sign it',
  consult: 'First consultations, fees & FAQ',
}

const solid = () => props.view !== 'chambers' || scrolled.value

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function openMenu() {
  menuOpen.value = true
  playTick(0.7)
  nextTick(() => {
    const first = document.querySelector('#mobile-menu a.drawer-link')
    if (first) first.focus({ preventScroll: true })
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
  () => {
    closeMenu(false)
  }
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
      <a class="brand" href="#/" aria-label="Kestrel Legal — chambers home" @click="onNav">
        <span class="brand-mark" aria-hidden="true">
          <svg viewBox="0 0 44 44" width="38" height="38" fill="none">
            <rect x="1" y="1" width="42" height="42" stroke="currentColor" stroke-opacity=".28" />
            <path d="M22 9v26M13 14h18M14.5 14l-4.5 11h9zM29.5 14l-4.5 11h9zM16 35h12" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" />
            <circle cx="22" cy="10" r="2.1" fill="#DC2626" />
          </svg>
        </span>
        <span class="brand-text">
          <span class="brand-name">KESTREL <i>·</i> LAW</span>
          <span class="brand-sub">IP, Media &amp; Technology Chambers</span>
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
        >
          <span class="nav-num">{{ r.num }}</span>{{ r.label }}
        </a>
      </nav>

      <div class="head-tools">
        <button
          type="button"
          class="sound-btn"
          :class="{ 'is-on': enabled }"
          :aria-pressed="enabled"
          aria-label="Toggle chambers room-tone and gavel tap sound"
          data-sound-toggle
          @click="toggle"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path v-if="enabled" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            <path v-else d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <span class="sound-label">Sound <b>{{ enabled ? 'on' : 'off' }}</b></span>
        </button>

        <button
          ref="burger"
          type="button"
          class="burger"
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
          <span class="drawer-num">{{ r.num }}</span>
          <span class="drawer-body">
            <span class="drawer-label">{{ r.label }}</span>
            <span class="drawer-sub">{{ DRAWER_SUBS[r.id] }}</span>
          </span>
          <span class="drawer-arrow" aria-hidden="true">→</span>
        </a>
      </nav>

      <div class="drawer-foot">
        <button
          type="button"
          class="drawer-sound"
          :class="{ 'is-on': enabled }"
          :aria-pressed="enabled"
          @click="toggle"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path v-if="enabled" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            <path v-else d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <span>Chambers room-tone &amp; gavel — <b>{{ enabled ? 'on' : 'off' }}</b></span>
        </button>
        <p class="drawer-addr">14 Verulam Row · London EC4A 2AX<br />Mon–Fri · 09:00–18:00</p>
      </div>
    </div>
  </div>
</template>
