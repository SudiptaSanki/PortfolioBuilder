<script setup>
import { ref, nextTick, onMounted, onBeforeUnmount } from 'vue'
import { NAV_LINKS, SITE } from '../data/content.js'
import { audio, toggleSound, getBeatPulse } from '../audio/engine.js'

const emit = defineEmits(['book'])

const scrolled = ref(false)
const activeId = ref('hero')
const menuOpen = ref(false)
const linksEl = ref(null)
const bpmDot = ref(null)
const burgerEl = ref(null)
const menuEl = ref(null)

let io = null
let raf = 0
let currentPulse = 0

function closeMenu(returnFocus = false) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (returnFocus) nextTick(() => burgerEl.value?.focus())
}

function toggleMenu() {
  menuOpen.value = !menuOpen.value
  if (menuOpen.value) {
    nextTick(() => {
      const first = menuEl.value?.querySelector('a, button')
      first?.focus()
    })
  }
}

async function onSound() {
  await toggleSound()
  if (audio.error) window.setTimeout(() => {}, 0)
}

function onBookClick() {
  closeMenu()
  emit('book')
}

function onMenuKeydown(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    closeMenu(true)
    return
  }
  if (e.key !== 'Tab') return
  const focusables = Array.from(
    menuEl.value?.querySelectorAll('a[href], button:not([disabled])') || []
  ).filter((el) => el.offsetParent !== null)
  if (!focusables.length) return
  const first = focusables[0]
  const last = focusables[focusables.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

// Magnetic links — pointer proximity nudges each nav link a few pixels.
function onLinksMove(e) {
  if (!linksEl.value) return
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  const links = linksEl.value.querySelectorAll('.dock-link')
  links.forEach((el) => {
    const r = el.getBoundingClientRect()
    const cx = r.left + r.width / 2
    const cy = r.top + r.height / 2
    const dx = e.clientX - cx
    const dy = e.clientY - cy
    const dist = Math.hypot(dx, dy)
    if (dist < 84) {
      const pull = (1 - dist / 84) * 5
      const ang = Math.atan2(dy, dx)
      el.style.transform = `translate(${(Math.cos(ang) * pull).toFixed(2)}px, ${(Math.sin(ang) * pull * 0.7).toFixed(2)}px)`
    } else {
      el.style.transform = ''
    }
  })
}
function onLinksLeave() {
  if (!linksEl.value) return
  linksEl.value.querySelectorAll('.dock-link').forEach((el) => {
    el.style.transform = ''
  })
}

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function onGlobalKey(e) {
  if (e.key === 'Escape' && menuOpen.value) closeMenu(true)
}

function pulseLoop(ts) {
  raf = requestAnimationFrame(pulseLoop)
  const dot = bpmDot.value
  if (!dot) return
  const beat = 60 / audio.bpm
  let p
  if (audio.enabled && audio.created) {
    p = getBeatPulse()
  } else {
    const phase = (ts / 1000 / beat) % 1
    p = 1 - phase
  }
  p = Math.max(0, Math.min(1, p))
  currentPulse += (p - currentPulse) * 0.45
  dot.style.transform = `scale(${(0.8 + currentPulse * 0.65).toFixed(3)})`
  dot.style.opacity = `${(0.4 + currentPulse * 0.6).toFixed(3)}`
}

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onGlobalKey)
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) activeId.value = e.target.id
        }
      },
      { rootMargin: '-38% 0px -55% 0px', threshold: 0 }
    )
    ;['hero', 'mixer', 'reel', 'cues', 'rates', 'studio'].forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
  }
  raf = requestAnimationFrame(pulseLoop)
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onGlobalKey)
  if (io) io.disconnect()
  if (raf) cancelAnimationFrame(raf)
})
</script>

<template>
  <header class="dock" :class="{ 'is-scrolled': scrolled, 'is-menu-open': menuOpen }" data-testid="site-dock">
    <a href="#hero" class="dock__brand" aria-label="Kaito Sato — back to top" @click="closeMenu()">
      <svg class="dock__mark" viewBox="0 0 36 36" aria-hidden="true">
        <circle cx="18" cy="18" r="16.5" fill="none" stroke="currentColor" stroke-opacity=".28" />
        <path d="M5 18c3.2-10 5.8-10 9 0s5.8 10 9 0 5.6-10 8 0" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="18" cy="18" r="2.6" fill="#22D3EE" />
      </svg>
      <span class="dock__name">KAITO <b>SATO</b></span>
    </a>

    <nav
      ref="linksEl"
      class="dock__links"
      aria-label="Primary"
      @pointermove="onLinksMove"
      @pointerleave="onLinksLeave"
    >
      <a
        v-for="l in NAV_LINKS"
        :key="l.id"
        :href="'#' + l.id"
        class="dock-link"
        :class="{ 'is-active': activeId === l.id }"
        :aria-current="activeId === l.id ? 'location' : undefined"
        :data-testid="'nav-' + l.id"
        @click="closeMenu()"
      >
        <span class="dock-link__num">{{ l.index }}</span>{{ l.label }}
      </a>
    </nav>

    <div class="dock__right">
      <div class="dock__bpm" data-testid="dock-bpm" aria-label="Live tempo, 112 BPM">
        <span ref="bpmDot" class="dock__pulse" aria-hidden="true"></span>
        <span class="dock__bpm-val">{{ audio.bpm }}</span>
        <span class="dock__bpm-unit">BPM</span>
      </div>

      <button
        class="dock__sound"
        :class="{ 'is-on': audio.enabled }"
        type="button"
        :aria-pressed="audio.enabled"
        :aria-label="audio.enabled ? 'Turn sound off' : 'Turn sound on'"
        data-testid="sound-toggle"
        @click="onSound"
      >
        <span class="eq" aria-hidden="true"><i></i><i></i><i></i></span>
        <span class="dock__sound-txt">{{ audio.enabled ? 'Sound On' : 'Sound Off' }}</span>
      </button>

      <button class="dock__book" type="button" data-testid="dock-book" @click="emit('book')">
        Book a session
      </button>

      <button
        ref="burgerEl"
        class="dock__burger"
        type="button"
        :aria-expanded="menuOpen"
        aria-controls="dock-menu"
        :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
        data-testid="menu-toggle"
        @click="toggleMenu"
      >
        <span></span><span></span>
      </button>
    </div>
    <span class="visually-hidden" role="status">{{ audio.error }}</span>
  </header>

  <Transition name="fade">
    <div v-if="menuOpen" class="dock-scrim" aria-hidden="true" @click="closeMenu(true)"></div>
  </Transition>

  <Transition name="menu">
    <aside
      v-if="menuOpen"
      id="dock-menu"
      ref="menuEl"
      class="dock-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      data-testid="dock-menu"
      @keydown="onMenuKeydown"
    >
      <div class="dock-menu__head">
        <span class="eyebrow">MENU · {{ SITE.locations.toUpperCase() }}</span>
        <button type="button" class="dock-menu__close" aria-label="Close menu" @click="closeMenu(true)">Close ×</button>
      </div>
      <nav class="dock-menu__links" aria-label="Mobile">
        <a
          v-for="l in NAV_LINKS"
          :key="l.id"
          :href="'#' + l.id"
          class="dock-menu__link"
          :data-testid="'m-nav-' + l.id"
          @click="closeMenu()"
        >
          <span>{{ l.index }}</span>
          <strong>{{ l.label }}</strong>
        </a>
      </nav>
      <button type="button" class="btn btn--cyan dock-menu__book" data-testid="m-book" @click="onBookClick">
        Start a scoring brief
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
      </button>
      <p class="dock-menu__meta">
        {{ SITE.email }}<br />
        {{ SITE.availability }} · {{ SITE.locations }}
      </p>
    </aside>
  </Transition>
</template>
