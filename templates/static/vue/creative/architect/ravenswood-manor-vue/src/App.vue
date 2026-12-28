<script setup>
import { ref, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { ROOMS } from './data/estate.js'
import { store } from './store.js'
import HeroStage from './components/HeroStage.vue'
import DossierSection from './components/DossierSection.vue'
import ChronologySection from './components/ChronologySection.vue'
import InquirySection from './components/InquirySection.vue'
import SiteFooter from './components/SiteFooter.vue'
import DossierDialog from './components/DossierDialog.vue'
import LedgerDialog from './components/LedgerDialog.vue'
import { Flame, MoonStar, ChevronDown } from 'lucide-vue-next'

const scrolled = ref(false)
const onScroll = () => { scrolled.value = window.scrollY > 24 }
let revealIO = null
onMounted(() => {
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  // scroll-linked reveal for every .reveal element on the page
  if ('IntersectionObserver' in window) {
    revealIO = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-in'); revealIO.unobserve(en.target) }
      })
    }, { threshold: 0.1, rootMargin: '0px 0px -5% 0px' })
    document.querySelectorAll('.reveal').forEach((n) => revealIO.observe(n))
  } else {
    document.querySelectorAll('.reveal').forEach((n) => n.classList.add('is-in'))
  }
})
onBeforeUnmount(() => { window.removeEventListener('scroll', onScroll); if (revealIO) revealIO.disconnect() })

// lock page scroll while a sheet is open (dialog-scoped, gutter-stable so no CLS)
watch(() => [store.clueOpen, store.dossierOpen], ([c, d]) => {
  document.documentElement.classList.toggle('modal-open', !!(c || d))
})

function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const y = Math.max(0, el.getBoundingClientRect().top + window.scrollY - 72)
  window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' })
}
function goTop() {
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
}
function chooseRoom(i) {
  store.chooseRoom(i)
  // if the visitor is reading further down the page, bring the hall back into view
  const hero = document.getElementById('top')
  const h = hero ? hero.offsetHeight : window.innerHeight
  if (window.scrollY > h * 0.55) goTop()
}
async function fromDossierToTour() {
  store.closeDossier()
  await nextTick()
  // let the scroll lock release before moving the page
  requestAnimationFrame(() => setTimeout(() => scrollToId('visit'), 40))
}
</script>

<template>
  <a class="skip" href="#dossiers">Skip to the archive</a>

  <header class="topbar" :class="{ 'is-scrolled': scrolled }">
    <div class="topbar__inner">
      <a class="brand" href="#top" aria-label="Ravenswood Estate — back to the hall" @click.prevent="goTop">
        <svg class="brand__mark" viewBox="0 0 28 32" aria-hidden="true">
          <path d="M4 30 V14 A10 10 0 0 1 24 14 V30" fill="none" stroke="currentColor" stroke-width="2" />
          <path d="M14 24 C10.5 21 11 17 14 13 C17 17 17.5 21 14 24 Z" fill="#E89B4A" />
          <path d="M14 20.5 C12.6 19.2 12.8 17.6 14 16 C15.2 17.6 15.4 19.2 14 20.5 Z" fill="#0F141B" />
        </svg>
        <span class="brand__text">
          <span class="brand__name">Ravenswood</span>
          <span class="brand__sub">Estate archive</span>
        </span>
      </a>

      <nav class="rooms" aria-label="Choose a room in the 3D hall">
        <span class="rooms__thumb" :style="{ transform: `translateX(${store.room * 100}%)` }" aria-hidden="true"></span>
        <button
          v-for="(r, i) in ROOMS"
          :key="r.id"
          type="button"
          class="rooms__btn"
          :class="{ 'is-active': store.room === i }"
          :aria-pressed="store.room === i"
          @click="chooseRoom(i)"
        >{{ r.label }}</button>
      </nav>

      <button
        type="button"
        class="lamp"
        :class="{ 'is-moon': store.mode === 'moonlit' }"
        :aria-pressed="store.mode === 'moonlit'"
        :aria-label="store.mode === 'lantern' ? 'Atmosphere: Lantern. Switch to Moonlit.' : 'Atmosphere: Moonlit. Switch to Lantern.'"
        @click="store.toggleMode()"
      >
        <component :is="store.mode === 'lantern' ? Flame : MoonStar" :size="16" :stroke-width="1.75" aria-hidden="true" />
        <span class="lamp__label">{{ store.mode === 'lantern' ? 'Lantern' : 'Moonlit' }}</span>
        <span class="lamp__track" aria-hidden="true"><span class="lamp__knob"></span></span>
      </button>
    </div>
  </header>

  <main>
    <HeroStage />
    <DossierSection />
    <ChronologySection />
    <InquirySection />
  </main>

  <SiteFooter />

  <DossierDialog
    :dossier-id="store.dossierOpen"
    @close="store.closeDossier()"
    @clue="(id) => store.openClue(id)"
    @tour="fromDossierToTour"
  />
  <LedgerDialog
    :clue-id="store.clueOpen"
    @close="store.closeClue()"
    @dossier="(id) => store.openDossier(id)"
  />
</template>
