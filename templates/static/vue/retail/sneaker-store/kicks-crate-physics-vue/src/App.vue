<script setup>
// Kicks & Crate — Streetwear & Pop-Up Merch Collective.
// Orchestration: preloader → shutters / drop floor → archive → lookbook →
// wholesale → inquiry dialog; shared bag + drawer + shutter state.
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { ITEMS } from './data/merch.js'
import Preloader from './components/Preloader.vue'
import TiltCursor from './components/TiltCursor.vue'
import ShutterIntro from './components/ShutterIntro.vue'
import SiteHeader from './components/SiteHeader.vue'
import DropFloor from './components/DropFloor.vue'
import DropDrawer from './components/DropDrawer.vue'
import PopUpArchive from './components/PopUpArchive.vue'
import LookbookStrip from './components/LookbookStrip.vue'
import WholesaleSection from './components/WholesaleSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import InquiryDialog from './components/InquiryDialog.vue'

const reduced = ref(false)
const loading = ref(true)
const shutterRolling = ref(false)
const shutterGone = ref(false)
const floorComp = ref(null)
const shutterRef = ref(null)

const drawer = ref({ open: false, id: null })
const bag = ref([])
const inquiry = ref({ open: false, prefill: {} })
const hoverId = ref(null)
const dragging = ref(false)

let rollTimer = 0

const drawerItem = computed(() => ITEMS.find((i) => i.id === drawer.value.id) || null)
const drawerIndex = computed(() => ITEMS.findIndex((i) => i.id === drawer.value.id))

function focusControls() {
  nextTick(() => {
    const el = document.getElementById('floor-zerog')
    if (el) el.focus({ preventScroll: true })
  })
}

function rollUp() {
  if (shutterRolling.value) return
  shutterRolling.value = true
  document.documentElement.classList.remove('is-locked')
  nextTick(() => floorComp.value?.drop?.())
  if (reduced.value) {
    shutterGone.value = true
    focusControls()
  } else {
    clearTimeout(rollTimer)
    rollTimer = setTimeout(() => {
      shutterGone.value = true
      focusControls()
    }, 700)
  }
}

function openDrawer(id) {
  if (!id) return
  drawer.value = { open: true, id }
}
function closeDrawer() {
  drawer.value = { ...drawer.value, open: false }
}
function toggleBag(id) {
  const key = id || drawer.value.id
  if (!key) return
  const i = bag.value.indexOf(key)
  if (i >= 0) bag.value.splice(i, 1)
  else bag.value.push(key)
}
function removeBag(id) {
  const i = bag.value.indexOf(id)
  if (i >= 0) bag.value.splice(i, 1)
}

function openInquiry(prefill = {}) {
  inquiry.value = { open: true, prefill: { ...prefill } }
}
function onSent() {
  bag.value = []
}

function askItem(id) {
  const it = ITEMS.find((x) => x.id === id)
  closeDrawer()
  openInquiry({
    type: 'stockist',
    message: it ? `Hi Kicks & Crate — a question about ${it.name}: ` : '',
  })
}

function onFloorHover(id) {
  hoverId.value = id
}
function onFloorDrag(payload) {
  dragging.value = !!payload?.dragging
}

onMounted(() => {
  reduced.value = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced.value) loading.value = false
  else document.documentElement.classList.add('is-locked')

  window.__kicksCrate = {
    brand: 'Kicks & Crate',
    get state() {
      return {
        loading: loading.value,
        shutterRolling: shutterRolling.value,
        shutterGone: shutterGone.value,
        hole: shutterRef.value?.getState?.() || null,
        floor: floorComp.value?.getSummary?.() || null,
        drawerOpen: drawer.value.open,
        drawerItem: drawer.value.id,
        bag: [...bag.value],
        dialogOpen: inquiry.value.open,
        dialogType: inquiry.value.prefill?.type || null,
        hoverId: hoverId.value,
        dragging: dragging.value,
        reducedMotion: reduced.value,
      }
    },
    rollUp,
    openShutter: rollUp,
    toggleGravity: () => floorComp.value?.toggleGravity(),
    setGravity: (on) => floorComp.value?.setGravity(on),
    shake: () => floorComp.value?.shake(),
    reset: () => floorComp.value?.reset(),
    reshuffle: () => floorComp.value?.reset(),
    drop: () => floorComp.value?.drop(),
    setFilter: (id) => floorComp.value?.setFilter(id),
    getBodies: () => floorComp.value?.getBodies() || [],
    getSummary: () => floorComp.value?.getSummary() || null,
    hitAt: (x, y) => floorComp.value?.hitAt?.(x, y) ?? null,
    growHole: (n) => shutterRef.value?.grow?.(n),
    openItem: openDrawer,
    closeDrawer,
    toggleBag: (id) => toggleBag(id),
    removeBag,
    openInquiry,
    closeInquiry: () => {
      inquiry.value = { ...inquiry.value, open: false }
    },
  }
})

onBeforeUnmount(() => {
  clearTimeout(rollTimer)
  document.documentElement.classList.remove('is-locked')
  delete window.__kicksCrate
})
</script>

<template>
  <a class="skip-link" href="#floor">Skip to the drop floor</a>

  <Preloader v-if="loading" @done="loading = false" />
  <TiltCursor :hover-id="hoverId" :dragging="dragging" />

  <SiteHeader :bag-count="bag.length" @open-inquiry="openInquiry" />

  <main id="main">
    <DropFloor
      ref="floorComp"
      :drawer-id="drawer.id"
      @open-item="openDrawer"
      @hover="onFloorHover"
      @drag="onFloorDrag"
    />
    <PopUpArchive @open-inquiry="openInquiry" @open-item="openDrawer" />
    <LookbookStrip />
    <WholesaleSection @open-inquiry="openInquiry" />
  </main>

  <SiteFooter />

  <ShutterIntro
    v-if="!shutterGone"
    ref="shutterRef"
    :rolling="shutterRolling"
    :reduced="reduced"
    @roll-up="rollUp"
  />

  <DropDrawer
    :open="drawer.open"
    :item="drawerItem"
    :in-bag="bag.includes(drawer.id)"
    :index="drawerIndex >= 0 ? drawerIndex : 0"
    :total="ITEMS.length"
    @close="closeDrawer"
    @toggle-bag="toggleBag"
    @ask="askItem"
  />

  <InquiryDialog
    v-model:open="inquiry.open"
    :prefill="inquiry.prefill"
    :bag="bag"
    @sent="onSent"
    @remove-bag="removeBag"
  />
</template>
