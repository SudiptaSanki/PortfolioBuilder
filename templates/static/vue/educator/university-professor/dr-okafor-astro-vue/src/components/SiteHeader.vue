<script setup>
import { ref, watch, nextTick, onMounted, onUnmounted } from 'vue'
import { ROUTES, useRoute } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  view: { type: String, default: 'observatory' },
})

const { enabled, toggle, playBlip } = useAudio()
const open = ref(false)
const scrolled = ref(false)
const drawerEl = ref(null)
const closeBtn = ref(null)
let lastFocus = null

function onAudio() {
  toggle()
}

function toggleMenu() {
  if (open.value) {
    closeMenu(true)
  } else {
    open.value = true
    lastFocus = document.activeElement
    document.body.style.overflow = 'hidden'
    nextTick(() => {
      if (closeBtn.value) closeBtn.value.focus()
    })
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
  if (window.innerWidth > 1020 && open.value) closeMenu()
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
      <a class="brand" href="#/" aria-label="OKAFOR · EXO — Dr. Amara Okafor, home" @click="onNav">
        <span class="brand-mark" aria-hidden="true"></span>
        <span class="brand-name">OKAFOR<span class="brand-dot" aria-hidden="true">·</span>EXO</span>
        <span class="brand-sub">Dr. Amara Okafor</span>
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
          :title="enabled ? 'Turn the pulsar telemetry bed off' : 'Turn the pulsar telemetry bed on'"
          aria-label="Pulsar telemetry audio"
          @click="onAudio"
        >
          <span class="audio-ico" :class="{ 'is-on': enabled }" aria-hidden="true">
            <i></i><i></i><i></i><i></i>
          </span>
          <span class="audio-label">Pulsar</span>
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
        <div class="drawer-top">
          <span class="drawer-brand display">OKAFOR<span aria-hidden="true">·</span>EXO</span>
          <button ref="closeBtn" class="drawer-close" type="button" aria-label="Close menu" @click="closeMenu(true)">
            <span class="mono">CLOSE</span>
            <i aria-hidden="true">×</i>
          </button>
        </div>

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
          <p class="mono drawer-org">AURELIA RIDGE OBSERVATORY · STATION ARS-9 · ATACAMA · 2,920 m</p>
          <p class="drawer-role">Dr. Amara Okafor — Chair of Astrobiology &amp; Exoplanet Science</p>
          <button class="btn btn-sm" :class="enabled ? 'btn-ghost' : 'btn-cyan'" type="button" @click="onAudio">
            {{ enabled ? 'Turn pulsar telemetry off' : 'Turn pulsar telemetry on' }}
          </button>
        </div>
      </div>
    </Teleport>
  </header>
</template>
