<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { ROUTES, useRoute } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  view: { type: String, default: 'stage' },
})

const { enabled, toggle, playBlip } = useAudio()
const open = ref(false)
const scrolled = ref(false)
const drawerEl = ref(null)
let lastFocus = null

function onAudio() {
  toggle()
}

function toggleMenu() {
  open.value = !open.value
  if (open.value) {
    lastFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    nextTick(() => {
      const first = drawerEl.value && drawerEl.value.querySelector('a[href], button')
      if (first) first.focus()
    })
  } else {
    closeMenu(true)
  }
}

function closeMenu(restoreFocus = false) {
  if (!open.value) return
  open.value = false
  document.body.style.overflow = ''
  if (restoreFocus && lastFocus && lastFocus.focus) lastFocus.focus()
}

function onNav() {
  if (enabled.value) playBlip(720, 0.9)
  closeMenu()
}

function onKey(e) {
  if (!open.value) return
  if (e.key === 'Escape') {
    closeMenu(true)
    return
  }
  // keep Tab inside the drawer while it is open
  if (e.key === 'Tab' && drawerEl.value) {
    const items = Array.from(drawerEl.value.querySelectorAll('a[href], button:not([disabled])'))
    if (!items.length) return
    const first = items[0]
    const last = items[items.length - 1]
    const active = document.activeElement
    if (!drawerEl.value.contains(active)) {
      e.preventDefault()
      ;(e.shiftKey ? last : first).focus()
    } else if (e.shiftKey && active === first) {
      e.preventDefault()
      last.focus()
    } else if (!e.shiftKey && active === last) {
      e.preventDefault()
      first.focus()
    }
  }
}

function onResize() {
  if (window.innerWidth >= 900 && open.value) closeMenu()
}

function onScroll() {
  scrolled.value = window.scrollY > 14
}

watch(
  () => props.view,
  () => closeMenu()
)

onMounted(() => {
  onScroll()
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
  window.addEventListener('scroll', onScroll, { passive: true })
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  window.removeEventListener('scroll', onScroll)
  document.body.style.overflow = ''
})
</script>

<template>
  <header class="site-head" :class="{ 'is-scrolled': scrolled, 'is-open': open }">
    <div class="site-head__inner shell">
      <a class="brand" href="#/" aria-label="SATO · OCEAN — Prof. Kenji Sato, home" @click="onNav">
        <span class="brand-name">SATO<span class="brand-dot" aria-hidden="true">·</span>OCEAN</span>
        <span class="brand-sub">Prof. Kenji Sato</span>
      </a>

      <nav class="site-nav" aria-label="Primary">
        <a
          v-for="r in ROUTES"
          :key="r.id"
          class="nav-link"
          :class="{ 'is-active': view === r.id }"
          :href="r.hash"
          :aria-current="view === r.id ? 'page' : undefined"
          @click="onNav"
        >
          <span class="nav-num mono" aria-hidden="true">{{ r.num }}</span>
          <span class="nav-label">{{ r.label }}</span>
        </a>
      </nav>

      <div class="head-actions">
        <button
          class="audio-btn"
          type="button"
          :aria-pressed="enabled ? 'true' : 'false'"
          :title="enabled ? 'Turn the hydrophone ambience off' : 'Turn the hydrophone ambience on'"
          @click="onAudio"
        >
          <span class="audio-ico" :class="{ 'is-on': enabled }" aria-hidden="true">
            <i></i><i></i><i></i>
          </span>
          <span class="audio-label">Hydrophone</span>
          <span class="audio-state mono">{{ enabled ? 'ON' : 'OFF' }}</span>
        </button>

        <button
          class="menu-btn"
          type="button"
          aria-controls="site-drawer"
          :aria-expanded="open ? 'true' : 'false'"
          :aria-label="open ? 'Close menu' : 'Open menu'"
          @click="toggleMenu"
        >
          <span class="menu-lines" aria-hidden="true"><i></i><i></i></span>
        </button>
      </div>
    </div>

    <Teleport to="body">
      <div v-if="open" id="site-drawer" ref="drawerEl" class="drawer" role="dialog" aria-modal="true" aria-label="Site menu">
      <nav class="drawer-nav" aria-label="Mobile">
        <a
          v-for="r in ROUTES"
          :key="r.id"
          class="drawer-link"
          :class="{ 'is-active': view === r.id }"
          :href="r.hash"
          :aria-current="view === r.id ? 'page' : undefined"
          @click="onNav"
        >
          <span class="drawer-num mono">{{ r.num }}</span>
          <span class="drawer-label display">{{ r.label }}</span>
          <span class="drawer-arr" aria-hidden="true">→</span>
        </a>
      </nav>
        <div class="drawer-foot">
          <p class="mono">KUROSHIO INSTITUTE OF OCEAN SCIENCE · ONNA, OKINAWA</p>
          <p>Chair of Marine Biology &amp; Coral Reef Ecology</p>
          <button class="btn btn-sm" :class="enabled ? 'btn-ghost' : 'btn-primary'" type="button" @click="onAudio">
            {{ enabled ? 'Turn hydrophone off' : 'Turn hydrophone on' }}
          </button>
        </div>
      </div>
    </Teleport>
  </header>
</template>
