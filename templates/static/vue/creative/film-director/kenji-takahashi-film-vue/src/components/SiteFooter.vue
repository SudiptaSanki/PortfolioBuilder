<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { studio, navSections } from '../data/content.js'

const emit = defineEmits(['inquiry'])

const clock = ref('')
let timer = 0

function tick() {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Tokyo',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    }).format(new Date())
    clock.value = parts
  } catch (e) {
    clock.value = ''
  }
}

onMounted(() => {
  tick()
  timer = setInterval(tick, 30000)
})
onBeforeUnmount(() => clearInterval(timer))
</script>

<template>
  <footer class="site-footer" aria-label="Site footer">
    <p class="footer__script" v-reveal>Quiet frames hold longer.</p>

    <div class="footer__grid">
      <div class="footer__col footer__col--brand" v-reveal="60">
        <p class="footer__wordmark">Kenji Takahashi</p>
        <p class="footer__role">{{ studio.role }}<br />{{ studio.place }}</p>
        <a class="footer__mail" :href="`mailto:${studio.email}`" data-cursor="hot">{{ studio.email }}</a>
      </div>

      <nav class="footer__col" aria-label="Sections" v-reveal="120">
        <p class="footer__cap">Sections</p>
        <ul class="footer__links">
          <li v-for="s in navSections" :key="s.id">
            <a :href="`#${s.id}`" data-cursor="hot"><span>{{ s.n }}</span>{{ s.label }}</a>
          </li>
          <li>
            <button type="button" class="footer__link-btn" data-cursor="hot" @click="emit('inquiry')">
              <span>04</span>Commission inquiry
            </button>
          </li>
        </ul>
      </nav>

      <div class="footer__col" v-reveal="180">
        <p class="footer__cap">Studio</p>
        <ul class="footer__facts">
          <li>Kanazawa, Ishikawa, Japan</li>
          <li v-if="clock">{{ clock }} JST · UTC+9</li>
          <li>Replies within a week</li>
        </ul>
        <p class="footer__honest">Sample portfolio. Films, festivals, credits and fees are fictional.</p>
      </div>
    </div>

    <div class="footer__bottom">
      <span>© 2026 Kenji Takahashi</span>
      <span class="footer__bottom-mid">Midnight Cobalt &amp; Electric Ice Cyan</span>
      <span>Vue 3.5 · Vite 5.4</span>
    </div>
  </footer>
</template>
