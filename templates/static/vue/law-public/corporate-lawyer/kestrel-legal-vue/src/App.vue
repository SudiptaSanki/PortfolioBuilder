<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from './composables/useRoute'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import ChambersView from './views/ChambersView.vue'
import PrecedentsView from './views/PrecedentsView.vue'
import RoyaltyLabView from './views/RoyaltyLabView.vue'
import ConsultView from './views/ConsultView.vue'

const { view, route } = useRoute()

const VIEWS = {
  chambers: ChambersView,
  precedents: PrecedentsView,
  'royalty-lab': RoyaltyLabView,
  consult: ConsultView,
}

const current = computed(() => VIEWS[view.value] || ChambersView)

const SUFFIX = ' · Kestrel Legal — IP, Media & Technology Law'
function setTitle() {
  document.title = route.value.title + SUFFIX
}

watch(
  view,
  () => {
    setTitle()
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
  },
  { flush: 'post' }
)

onMounted(setTitle)
</script>

<template>
  <SiteHeader :view="view" />
  <main id="main" tabindex="-1">
    <component :is="current" :key="view" />
  </main>
  <SiteFooter />
</template>

<style>
main:focus {
  outline: none;
}
</style>
