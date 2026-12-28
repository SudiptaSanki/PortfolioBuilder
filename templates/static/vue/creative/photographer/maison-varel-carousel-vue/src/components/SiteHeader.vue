<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue'
import { SITE } from '../data/site.js'
import { NAV } from '../composables/useRoute.js'

const props = defineProps({
  active: { type: String, default: '' }, // 'work' | 'index' | 'about' | 'contact'
  fromIndex: { type: Boolean, default: false },
})

const timeText = ref('')
const isoText = ref('')
let timer = 0

function tick() {
  const now = new Date()
  try {
    timeText.value = new Intl.DateTimeFormat('en-GB', {
      timeZone: SITE.timeZone,
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(now)
  } catch {
    timeText.value = now.toTimeString().slice(0, 5)
  }
  isoText.value = now.toISOString()
}

onMounted(() => {
  tick()
  timer = window.setInterval(tick, 20000)
})
onUnmounted(() => window.clearInterval(timer))

const links = computed(() =>
  NAV.map((item) => {
    if ((item.id === 'about' || item.id === 'contact') && props.fromIndex) {
      return { ...item, href: `#/${item.id}?from=index` }
    }
    return { ...item, href: item.hash }
  })
)
</script>

<template>
  <header class="site-head">
    <a class="wordmark" href="#/" aria-label="Maison Varel — selected work">
      <span class="wordmark-name">Maison Varel</span>
      <span class="wordmark-sub">Art direction &amp; still-life photography</span>
    </a>

    <nav class="site-nav" aria-label="Primary">
      <a
        v-for="item in links"
        :key="item.id"
        :href="item.href"
        class="nav-link"
        :class="{ 'is-active': active === item.id }"
        :aria-current="active === item.id ? 'page' : undefined"
      >
        {{ item.label }}
      </a>
    </nav>

    <p class="site-clock" aria-label="Local time in Antwerp">
      <span class="clock-city">Antwerp</span>
      <time class="tabular" :datetime="isoText">{{ timeText }}</time>
    </p>
  </header>
</template>
