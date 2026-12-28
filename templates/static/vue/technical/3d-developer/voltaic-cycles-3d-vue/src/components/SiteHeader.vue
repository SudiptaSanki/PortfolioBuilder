<script setup>
// Minimalist corner-HUD header + full-screen staggered spec menu.
import { ref, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { MENU_ITEMS, MENU_SPECS, BRAND } from '../data/platform.js'

const scrolled = ref(false)
const menuOpen = ref(false)
const menuBtn = ref(null)
const menuEl = ref(null)

const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

function onScroll() {
  scrolled.value = (window.scrollY || 0) > 28
}

function goTo(id) {
  const el = document.getElementById(id)
  if (!el) return
  el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
}

function goTop() {
  window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
}

function openMenu() {
  menuOpen.value = true
  document.documentElement.classList.add('menu-open')
  nextTick(() => {
    const first = menuEl.value?.querySelector('.specmenu__link')
    first?.focus({ preventScroll: true })
  })
}

function closeMenu(returnFocus = true) {
  if (!menuOpen.value) return
  menuOpen.value = false
  document.documentElement.classList.remove('menu-open')
  if (returnFocus) nextTick(() => menuBtn.value?.focus({ preventScroll: true }))
}

function select(id) {
  closeMenu(false)
  // wait for the overlay to release the scroll lock before scrolling
  setTimeout(() => goTo(id), 60)
}

function onKeydown(e) {
  if (!menuOpen.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    closeMenu()
    return
  }
  if (e.key === 'Tab' && menuEl.value) {
    const nodes = Array.from(
      menuEl.value.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((n) => n.offsetParent !== null)
    if (!nodes.length) return
    const first = nodes[0]
    const last = nodes[nodes.length - 1]
    if (e.shiftKey && (document.activeElement === first || !menuEl.value.contains(document.activeElement))) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  document.documentElement.classList.remove('menu-open')
})
</script>

<template>
  <header class="hud" :class="{ 'is-scrolled': scrolled, 'is-open': menuOpen }">
    <a class="hud__brand" href="#top" aria-label="Voltaic Cycles — back to top" @click.prevent="goTop">
      <span class="hud__mark" aria-hidden="true">
        <svg viewBox="0 0 32 32" fill="none">
          <rect x="1" y="1" width="30" height="30" rx="8" stroke="currentColor" stroke-width="1.6" />
          <path d="M8 9h5l3.5 10L20 9h4l-6 15h-4.5L8 9Z" fill="#C6FF3D" />
          <path d="M24.5 5.5 20 12h3l-1.5 5 5-7h-3l1-4.5Z" fill="#F8FAFC" />
        </svg>
      </span>
      <span class="hud__name">
        <strong>VOLTAIC</strong>
        <small class="mono">CYCLES · V—01</small>
      </span>
    </a>

    <p class="hud__center mono" aria-hidden="true">
      <i class="hud__pulse"></i>
      ROTTERDAM · FRAME LAB <span>/</span> TAICHUNG · DRIVE LAB
    </p>

    <div class="hud__right">
      <span class="hud__status mono" aria-hidden="true">2026 · 540 WH · 95 NM</span>
      <button
        ref="menuBtn"
        class="hud__menu"
        type="button"
        aria-controls="spec-menu"
        :aria-expanded="menuOpen"
        :aria-label="menuOpen ? 'Close specification menu' : 'Open specification menu'"
        @click="menuOpen ? closeMenu() : openMenu()"
      >
        <span class="hud__menu-label mono">{{ menuOpen ? 'CLOSE' : 'MENU' }}</span>
        <span class="hud__burger" :class="{ 'is-x': menuOpen }" aria-hidden="true"><i></i><i></i></span>
      </button>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="menuOpen"
        id="spec-menu"
        ref="menuEl"
        class="specmenu"
        role="dialog"
        aria-modal="true"
        aria-label="Specification menu"
      >
        <div class="specmenu__bg" aria-hidden="true"></div>
        <div class="specmenu__inner">
          <div class="specmenu__head mono">
            <span>SPEC MENU — PLATFORM V—01</span>
            <span>06 SECTIONS · ESC TO CLOSE</span>
          </div>

          <div class="specmenu__grid">
            <nav class="specmenu__nav" aria-label="Sections">
              <a
                v-for="(item, i) in MENU_ITEMS"
                :key="item.id"
                class="specmenu__link"
                :href="`#${item.id}`"
                :style="{ '--i': i }"
                :data-nav="item.id"
                @click.prevent="select(item.id)"
              >
                <span class="specmenu__idx mono">{{ item.index }}</span>
                <span class="specmenu__label">{{ item.label }}</span>
                <span class="specmenu__meta mono">{{ item.meta }}</span>
                <span class="specmenu__arr" aria-hidden="true">↗</span>
              </a>
            </nav>

            <aside class="specmenu__aside">
              <p class="mono specmenu__aside-title">V—01 SPECIFICATION</p>
              <dl class="specmenu__specs">
                <div v-for="s in MENU_SPECS" :key="s[0]">
                  <dt class="mono">{{ s[0] }}</dt>
                  <dd>{{ s[1] }}</dd>
                </div>
              </dl>
              <div class="specmenu__cta">
                <button class="btn btn--volt" type="button" @click="select('contact')">
                  Book a test ride <span class="btn__arr" aria-hidden="true">→</span>
                </button>
                <a class="specmenu__mail mono" :href="`mailto:${BRAND.email}`">{{ BRAND.email }}</a>
              </div>
            </aside>
          </div>

          <div class="specmenu__foot mono" aria-hidden="true">
            <span>ELECTRIC URBAN MOBILITY &amp; INDUSTRIAL DESIGN STUDIO</span>
            <span>54.0°N · 4.5°E</span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
