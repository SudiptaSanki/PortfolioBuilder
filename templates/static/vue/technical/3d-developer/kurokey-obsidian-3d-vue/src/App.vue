<script setup>
import { ref, computed, onMounted, onBeforeUnmount, nextTick } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import ControlStrip from './components/ControlStrip.vue'
import EditionsSection from './components/EditionsSection.vue'
import SwitchSection from './components/SwitchSection.vue'
import CraftSection from './components/CraftSection.vue'
import CommissionSection from './components/CommissionSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import BoardDialog from './components/BoardDialog.vue'
import { EDITION_BY_ID } from './data/catalog.js'

const engine = ref(null)
const mode = ref('ice')
const sound = ref(false)
const activeBoardId = ref('')
const presetBoard = ref('')
const activeBoard = computed(() => EDITION_BY_ID[activeBoardId.value] || null)

let revealObserver = null

function onEngineReady(api) {
  engine.value = api
  if (api) {
    api.setMode(mode.value)
    api.setSound(sound.value)
  }
}

function setMode(next) {
  mode.value = next
  if (engine.value) engine.value.setMode(next)
}

function setSound(next) {
  const api = engine.value
  if (!api) {
    sound.value = !!next
    return
  }
  if (next) {
    const ok = api.setSound(true)
    sound.value = !!ok
    if (ok) api.playSwitchSound('graphite-t1')
  } else {
    api.setSound(false)
    sound.value = false
  }
}

function playSwitch(id) {
  const api = engine.value
  if (!api) return
  api.setSwitch(id)
  if (!sound.value) {
    const ok = api.setSound(true)
    sound.value = !!ok
  }
  if (sound.value) api.playSwitchSound(id)
}

function openDialog(id) {
  activeBoardId.value = id
}

function closeDialog() {
  activeBoardId.value = ''
}

function commissionBoard(id) {
  activeBoardId.value = ''
  presetBoard.value = ''
  nextTick(() => {
    presetBoard.value = id
    const el = document.getElementById('commission')
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  })
}

onMounted(() => {
  nextTick(() => {
    if (!('IntersectionObserver' in window)) {
      document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-in'))
      return
    }
    revealObserver = new IntersectionObserver(
      (entries) => {
        for (const en of entries) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in')
            revealObserver.unobserve(en.target)
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -6% 0px' }
    )
    document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el))
  })
})

onBeforeUnmount(() => {
  if (revealObserver) revealObserver.disconnect()
})
</script>

<template>
  <SiteHeader />

  <main id="main">
    <HeroStage @ready="onEngineReady" />
    <ControlStrip :mode="mode" :sound="sound" @update:mode="setMode" @update:sound="setSound" />
    <EditionsSection @open="openDialog" />
    <SwitchSection :sound="sound" @play-switch="playSwitch" />
    <CraftSection />
    <CommissionSection :preset-board="presetBoard" />
  </main>

  <SiteFooter />

  <BoardDialog :board="activeBoard" @close="closeDialog" @commission="commissionBoard" />
</template>
