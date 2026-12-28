<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { STORY, NOTES } from '../data/site.js'
import imgRoom from '../assets/img/story-roastery.webp'

const statementEl = ref(null)
const words = computed(() => STORY.statement.split(' '))
let pending = 0
let onScroll = null
let poll = 0
let lastSig = ''

function signature() {
  return `${window.scrollY}|${window.innerHeight}|${document.documentElement.scrollHeight}`
}

function paint() {
  const el = statementEl.value
  if (!el) return
  const spans = [...el.querySelectorAll('.statement__w')]
  if (!spans.length) return
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (reduced) {
    spans.forEach((s) => {
      s.style.opacity = '1'
      s.style.transform = 'none'
    })
    return
  }
  const rect = el.getBoundingClientRect()
  const vh = window.innerHeight || 1
  const total = rect.height + vh * 0.62
  const p = Math.min(1, Math.max(0, (vh * 0.88 - rect.top) / total))
  const n = spans.length
  const head = p * (n + 4.4) - 1
  spans.forEach((s, i) => {
    const t = Math.min(1, Math.max(0, (head - i) / 2.2))
    s.style.opacity = (0.16 + 0.84 * t).toFixed(3)
    s.style.transform = `translateY(${((1 - t) * 0.1).toFixed(3)}em)`
  })
}

onMounted(() => {
  paint()
  lastSig = signature()
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  onScroll = () => {
    if (pending) return
    pending = requestAnimationFrame(() => {
      pending = 0
      lastSig = signature()
      paint()
    })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('resize', onScroll, { passive: true })
  poll = setInterval(() => {
    if (!pending && signature() !== lastSig) onScroll()
  }, 150)
})

onBeforeUnmount(() => {
  cancelAnimationFrame(pending)
  clearInterval(poll)
  if (onScroll) {
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  }
})
</script>

<template>
  <section id="story" class="section story" aria-labelledby="story-title">
    <div class="wrap">
      <div class="story__grid">
        <div class="story__text" v-reveal>
          <h2 id="story-title" class="section__title">{{ STORY.title }}</h2>
          <p v-for="para in STORY.paragraphs" :key="para" class="story__p">{{ para }}</p>
        </div>

        <figure class="story__figure" v-reveal="140">
          <img :src="imgRoom" :alt="STORY.figureAlt" width="1400" height="788" decoding="async" />
          <figcaption>{{ STORY.figureCaption }}</figcaption>
        </figure>
      </div>

      <p ref="statementEl" class="statement">
        <span v-for="w in words" :key="w" class="statement__w">{{ w }}</span>
      </p>
    </div>

    <div class="wrap notes" v-reveal>
      <h2 class="notes__title">Notes from the bar</h2>
      <ul class="notes__list">
        <li v-for="n in NOTES" :key="n.who" class="note">
          <blockquote class="note__quote">“{{ n.quote }}”</blockquote>
          <p class="note__who"><strong>{{ n.who }}</strong><span>{{ n.since }}</span></p>
        </li>
      </ul>
    </div>
  </section>
</template>
