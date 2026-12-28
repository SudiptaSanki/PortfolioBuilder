<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { Menu as MenuIcon, X, MapPin } from 'lucide-vue-next'
import { BRAND, NAV, DRAWER_JP } from '../data/site.js'
import { openBooking } from '../lib/ui.js'
import { registerDebug } from '../lib/debug.js'

const scrolled = ref(false)
const drawerEl = ref(null)
const drawerOpen = ref(false)
const activeSection = ref(null)

let raf = 0
let unreg = null
let poll = 0
let lastSig = ''

function signature() {
  return `${window.scrollY}|${window.innerHeight}|${document.documentElement.scrollHeight}`
}

function paint() {
  raf = 0
  lastSig = signature()
  scrolled.value = window.scrollY > 32
  const line = window.innerHeight * 0.42
  let current = null
  for (const item of NAV) {
    const id = item.href.slice(1)
    const s = document.getElementById(id)
    if (!s) continue
    const r = s.getBoundingClientRect()
    if (r.top <= line && r.bottom > line) {
      current = id
      break
    }
  }
  activeSection.value = current
}

function onScroll() {
  if (!raf) raf = requestAnimationFrame(paint)
}

onMounted(() => {
  paint()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  // Scroll events can be coalesced or dropped for programmatic jumps; a cheap
  // 150ms signature poll keeps the scroll-spy and solid header honest.
  poll = setInterval(() => {
    if (!raf && signature() !== lastSig) onScroll()
  }, 150)
  unreg = registerDebug('nav', () => ({
    activeSection: activeSection.value,
    scrolled: scrolled.value,
    drawerOpen: drawerOpen.value,
  }))
})

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  clearInterval(poll)
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('resize', onScroll)
  if (unreg) unreg()
})

function toggleDrawer() {
  const el = drawerEl.value
  if (!el) return
  if (el.open) {
    el.close()
  } else {
    el.showModal()
    drawerOpen.value = true
  }
}

function onDrawerClose() {
  drawerOpen.value = false
}

function closeDrawer() {
  const el = drawerEl.value
  if (el && el.open) el.close()
}

function reserveFromDrawer() {
  closeDrawer()
  openBooking()
}

const isActive = (item) => activeSection.value === item.href.slice(1)
</script>

<template>
  <header :class="['site-header', scrolled && 'is-solid']">
    <div class="site-header__inner">
      <a class="brand" href="#top" aria-label="Kuroha Roasters, back to top">
        <span class="brand__name">{{ BRAND.name }}</span>
        <span class="brand__jp" lang="ja">{{ BRAND.jp }}</span>
      </a>

      <nav class="nav" aria-label="Primary">
        <a
          v-for="item in NAV"
          :key="item.href"
          :class="['nav__link', isActive(item) && 'is-active']"
          :href="item.href"
          :aria-current="isActive(item) ? 'true' : undefined"
          v-magnet="[0.16, 3]"
        >{{ item.label }}</a>
      </nav>

      <button
        class="menu-btn"
        type="button"
        :aria-label="drawerOpen ? 'Close menu' : 'Open menu'"
        aria-haspopup="dialog"
        :aria-expanded="drawerOpen"
        @click="toggleDrawer"
      >
        <X v-if="drawerOpen" :size="22" :stroke-width="1.75" />
        <MenuIcon v-else :size="22" :stroke-width="1.75" />
      </button>
    </div>
  </header>

  <dialog ref="drawerEl" class="drawer" aria-label="Site menu" @close="onDrawerClose">
    <div class="drawer__inner">
      <div class="drawer__top">
        <span class="brand brand--drawer">
          <span class="brand__name">{{ BRAND.name }}</span>
          <span class="brand__jp" lang="ja">{{ BRAND.jp }}</span>
        </span>
        <button class="icon-btn" type="button" aria-label="Close menu" @click="closeDrawer">
          <X :size="22" :stroke-width="1.75" />
        </button>
      </div>

      <nav class="drawer__nav" aria-label="Mobile">
        <a
          v-for="(item, i) in NAV"
          :key="item.href"
          class="drawer__link"
          :href="item.href"
          :style="`--i:${i}`"
          @click="closeDrawer"
        >
          <span class="drawer__link-jp" lang="ja">{{ DRAWER_JP[i] }}</span>
          <span>{{ item.label }}</span>
        </a>
      </nav>

      <div class="drawer__foot">
        <button class="btn btn--copper btn--wide" type="button" @click="reserveFromDrawer">
          Book a tasting
        </button>
        <p class="drawer__addr">
          <MapPin :size="15" :stroke-width="1.75" />
          <span>{{ BRAND.address[0] }}, {{ BRAND.address[1] }}</span>
        </p>
      </div>
    </div>
  </dialog>
</template>
