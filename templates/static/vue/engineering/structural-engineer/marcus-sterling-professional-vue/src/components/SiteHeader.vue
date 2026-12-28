<script setup>
// Glassmorphic sticky header with an active-section sliding indicator and a
// full-screen kinetic overlay menu (available at every viewport width).
import { ref, reactive, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { NAV, PROFILE } from '../data/practice.js'

const emit = defineEmits(['book'])

const scrolled = ref(false)
const progress = ref(0)
const active = ref('')
const open = ref(false)
const navRef = ref(null)
const menuBtn = ref(null)
const closeBtn = ref(null)
const linkEls = []
const ind = reactive({ x: 0, w: 0, on: false })

let rafId = 0

function prefersReduced() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function placeIndicator() {
  const nav = navRef.value
  const i = NAV.findIndex((n) => n.id === active.value)
  const el = i >= 0 ? linkEls[i] : null
  if (!nav || !el || nav.offsetParent === null || el.offsetWidth === 0) {
    ind.on = false
    return
  }
  ind.x = el.offsetLeft
  ind.w = el.offsetWidth
  ind.on = true
}

function onScroll() {
  if (rafId) return
  rafId = requestAnimationFrame(() => {
    rafId = 0
    const y = window.scrollY || window.pageYOffset || 0
    scrolled.value = y > 24
    const doc = document.documentElement
    const max = doc.scrollHeight - window.innerHeight
    progress.value = max > 0 ? Math.min(1, Math.max(0, y / max)) : 0

    let cur = ''
    for (const item of NAV) {
      const el = document.getElementById(item.id)
      if (!el) continue
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.42) cur = item.id
    }
    if (max > 0 && y >= max - 4) cur = NAV[NAV.length - 1].id
    if (cur !== active.value) {
      active.value = cur
      nextTick(placeIndicator)
    } else if (ind.on) {
      placeIndicator()
    }
  })
}

function goTo(id) {
  const wasOpen = open.value
  open.value = false
  const el = id === 'top' ? document.body : document.getElementById(id)
  if (id === 'top') {
    window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' })
    return
  }
  if (el) el.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' })
  void wasOpen
}

function bookFromMenu() {
  open.value = false
  emit('book', 'General enquiry')
}

function trapFocus(e) {
  const root = document.getElementById('overlay-menu')
  if (!root) return
  const f = root.querySelectorAll('a[href], button:not([disabled])')
  if (!f.length) return
  const first = f[0]
  const last = f[f.length - 1]
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault()
    last.focus()
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault()
    first.focus()
  }
}

function onKeydown(e) {
  if (!open.value) return
  if (e.key === 'Escape') {
    e.preventDefault()
    open.value = false
  } else if (e.key === 'Tab') {
    trapFocus(e)
  }
}

function onResize() {
  placeIndicator()
}

watch(open, async (v) => {
  document.body.classList.toggle('no-scroll', v)
  if (v) {
    await nextTick()
    closeBtn.value?.focus()
  } else {
    menuBtn.value?.focus()
  }
})

watch(active, () => nextTick(placeIndicator))

onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
  onScroll()
  nextTick(placeIndicator)
  document.fonts?.ready?.then(placeIndicator).catch(() => {})
})

onBeforeUnmount(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  if (rafId) cancelAnimationFrame(rafId)
})
</script>

<template>
  <header class="hd" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="hd__progress" :style="{ transform: `scaleX(${progress.toFixed(4)})` }" aria-hidden="true"></div>

    <div class="hd__inner">
      <a class="hd__brand" href="#top" aria-label="Sterling Facade & Structure — back to top" @click.prevent="goTo('top')">
        <svg class="hd__mark" viewBox="0 0 34 34" fill="none" aria-hidden="true">
          <rect x="0.5" y="0.5" width="33" height="33" stroke="rgba(148,163,184,0.42)" />
          <path d="M6 27h7v-8h7v-8h7" stroke="#F59E0B" stroke-width="3" />
          <rect x="25" y="8" width="3" height="3" fill="#FBBF24" />
        </svg>
        <span class="hd__word">
          STERLING
          <small>FACADE &amp; STRUCTURE</small>
        </span>
      </a>

      <nav ref="navRef" class="hd__nav" aria-label="Primary" :data-active="active">
        <a
          v-for="(n, i) in NAV"
          :key="n.id"
          :ref="(el) => (linkEls[i] = el)"
          :href="`#${n.id}`"
          class="hd__link"
          :class="{ 'is-active': active === n.id }"
          :aria-current="active === n.id ? 'true' : undefined"
          @click.prevent="goTo(n.id)"
        >
          <span class="hd__num" aria-hidden="true">{{ n.num }}</span>{{ n.label }}
        </a>
        <span
          class="hd__ind"
          :class="{ 'is-on': ind.on }"
          :style="{ width: ind.w + 'px', transform: `translate3d(${ind.x}px, 0, 0)` }"
          aria-hidden="true"
        ></span>
      </nav>

      <div class="hd__actions">
        <button class="btn btn--amber btn--sm hd__cta" type="button" @click="emit('book', 'General enquiry')">
          Book Consultation
        </button>
        <button
          ref="menuBtn"
          class="hd__menu-btn"
          type="button"
          aria-label="Open full-screen menu"
          aria-controls="overlay-menu"
          :aria-expanded="open"
          @click="open = true"
        >
          <span class="hd__menu-word mono" aria-hidden="true">MENU</span>
          <span class="hd__menu-ico" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>
  </header>

  <Teleport to="body">
    <Transition name="menu">
      <div
        v-if="open"
        id="overlay-menu"
        class="menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        data-zone="dark"
      >
        <div class="menu__grid" aria-hidden="true"></div>
        <div class="menu__glow" aria-hidden="true"></div>

        <div class="menu__top">
          <span class="menu__brand">
            <svg width="30" height="30" viewBox="0 0 34 34" fill="none" aria-hidden="true">
              <rect x="0.5" y="0.5" width="33" height="33" stroke="rgba(148,163,184,0.42)" />
              <path d="M6 27h7v-8h7v-8h7" stroke="#F59E0B" stroke-width="3" />
            </svg>
            <span class="menu__brand-word">STERLING<small>FACADE &amp; STRUCTURE</small></span>
          </span>
          <span class="menu__sheet mono" aria-hidden="true">INDEX · SHEET MS-2026/01</span>
          <button ref="closeBtn" class="menu__close" type="button" aria-label="Close menu" @click="open = false">
            <span class="mono" aria-hidden="true">CLOSE</span>
            <svg width="15" height="15" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M1.5 1.5l13 13M14.5 1.5l-13 13" stroke="currentColor" stroke-width="1.6" />
            </svg>
          </button>
        </div>

        <nav class="menu__nav" aria-label="Overlay">
          <a
            v-for="(n, i) in NAV"
            :key="n.id"
            :href="`#${n.id}`"
            class="menu__link"
            :style="{ '--i': i }"
            @click.prevent="goTo(n.id)"
          >
            <span class="menu__num mono" aria-hidden="true">{{ n.num }}</span>
            <span class="menu__word"><span class="menu__word-i">{{ n.label }}</span></span>
            <span class="menu__desc mono" aria-hidden="true">{{ n.desc }}</span>
            <span class="menu__arr" aria-hidden="true">→</span>
          </a>
        </nav>

        <div class="menu__foot">
          <div class="menu__facts">
            <p class="mono">{{ PROFILE.credentialsLine }}</p>
            <p class="mono">{{ PROFILE.cities }}</p>
            <p class="mono menu__facts-hide">{{ PROFILE.availability }}</p>
          </div>
          <button class="btn btn--amber menu__cta" type="button" @click="bookFromMenu">
            Book Consultation <span class="btn__arr" aria-hidden="true">→</span>
          </button>
        </div>

        <div class="menu__ticker" aria-hidden="true">
          <div class="menu__ticker-in">
            <span v-for="k in 2" :key="k">
              INDEPENDENT PEER REVIEW — FACADE ENGINEERING ADVISORY — FORENSIC &amp; EXPERT WITNESS — DIAGRID FACADE
              STUDY MS-01 —&nbsp;
            </span>
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>
