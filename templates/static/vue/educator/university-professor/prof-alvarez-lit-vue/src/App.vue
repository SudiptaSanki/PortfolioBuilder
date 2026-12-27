<script setup>
import { computed, watch, onMounted } from 'vue'
import { useRoute } from './composables/useRoute'
import SiteHeader from './components/SiteHeader.vue'
import SiteFooter from './components/SiteFooter.vue'
import OverviewView from './views/OverviewView.vue'
import SeminarsView from './views/SeminarsView.vue'
import ScansionView from './views/ScansionView.vue'
import OfficeView from './views/OfficeView.vue'

const { view, route } = useRoute()

const VIEWS = {
  overview: OverviewView,
  seminars: SeminarsView,
  scansion: ScansionView,
  'office-hours': OfficeView,
}

const current = computed(() => VIEWS[view.value] || OverviewView)

const SUFFIX = ' · Prof. Mateo Alvarez — Comparative Literature & Philosophy'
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
