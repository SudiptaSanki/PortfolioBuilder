<script setup>
import { ref, reactive, onMounted, onBeforeUnmount, nextTick } from 'vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroStage from './components/HeroStage.vue'
import FlavorsSection from './components/FlavorsSection.vue'
import SourcingSection from './components/SourcingSection.vue'
import PackSection from './components/PackSection.vue'
import WholesaleSection from './components/WholesaleSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import FlavorDialog from './components/FlavorDialog.vue'
import { FLAVOR_BY_ID } from './data/catalog.js'

const engine = ref(null)
const flavorId = ref('raw')
const dialogId = ref('')
const preset = reactive({ pack: '', flavor: '', buyer: '', nonce: 0 })

let revealObserver = null

function onEngineReady(api) {
  engine.value = api
  if (api) api.setFlavor(flavorId.value)
}

function setFlavor(id) {
  if (!FLAVOR_BY_ID[id] || flavorId.value === id) return
  flavorId.value = id
  if (engine.value) engine.value.setFlavor(id)
}

function openDialog(id) {
  if (FLAVOR_BY_ID[id]) dialogId.value = id
}

function closeDialog() {
  dialogId.value = ''
}

function scrollToId(id) {
  const el = document.getElementById(id)
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
}

// Nutrition sheet → "Order a 4-pack of this" : switch flavor, prefill the form, go there.
function orderFlavor(id) {
  dialogId.value = ''
  setFlavor(id)
  preset.pack = 'four'
  preset.flavor = id
  preset.buyer = 'home'
  preset.nonce += 1
  nextTick(() => scrollToId('wholesale'))
}

// Pack selector → "Order this pack" : prefill the form with the pack + active flavor.
function orderPack(packId) {
  preset.pack = packId
  preset.flavor = flavorId.value
  preset.buyer = 'home'
  preset.nonce += 1
  nextTick(() => scrollToId('wholesale'))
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
    <HeroStage :flavor="flavorId" @ready="onEngineReady" @select="setFlavor" />
    <FlavorsSection :active="flavorId" @select="setFlavor" @open="openDialog" />
    <SourcingSection />
    <PackSection :flavor="flavorId" @order="orderPack" />
    <WholesaleSection :flavor="flavorId" :preset="preset" />
  </main>

  <SiteFooter />

  <FlavorDialog :flavor="dialogId ? FLAVOR_BY_ID[dialogId] : null" @close="closeDialog" @order="orderFlavor" />
</template>
