<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { films } from '../data/content.js'

const emit = defineEmits(['open'])

const previewIndex = ref(0)
const previewOn = ref(false)
const previewBelow = ref(false)
const posX = ref(0)
const posY = ref(0)
const source = ref('pointer')
let canHover = true

const active = computed(() => films[previewIndex.value] || films[0])

function clampX(x) {
  const vw = window.innerWidth || 1440
  const half = 172
  return Math.max(half + 12, Math.min(vw - half - 12, x))
}

function show(i, x, y, below) {
  previewIndex.value = i
  posX.value = clampX(x)
  posY.value = y
  previewBelow.value = !!below
  previewOn.value = true
}

function onEnter(e, i) {
  if (!canHover) return
  source.value = 'pointer'
  show(i, e.clientX, e.clientY, e.clientY < 280)
}

function onMove(e) {
  if (!canHover || !previewOn.value || source.value !== 'pointer') return
  posX.value = clampX(e.clientX)
  posY.value = e.clientY
  previewBelow.value = e.clientY < 280
}

function onLeave() {
  if (source.value === 'pointer') previewOn.value = false
}

function onFocus(e, i) {
  source.value = 'focus'
  const r = e.currentTarget.getBoundingClientRect()
  const x = Math.min(r.right - 150, window.innerWidth - 200)
  show(i, x, r.top + 8, false)
}

function onBlur() {
  if (source.value === 'focus') previewOn.value = false
}

function openFilm(i) {
  previewOn.value = false
  emit('open', i)
}

onMounted(() => {
  canHover = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches
})
onBeforeUnmount(() => {
  previewOn.value = false
})
</script>

<template>
  <section id="films" class="section films" aria-labelledby="films-title">
    <header class="sec-head" v-reveal>
      <div>
        <p class="kicker"><span class="kicker__n">01</span> Filmography</p>
        <h2 id="films-title" class="sec-title">Selected <em>films</em></h2>
      </div>
      <p class="sec-head__note">Six shorts, 2018 to 2024. Open a title for synopsis, credits and festival history.</p>
    </header>

    <ol class="film-list" @pointermove="onMove" @pointerleave="onLeave">
      <li v-for="(film, i) in films" :key="film.id" v-reveal="i * 55">
        <button
          class="film-row"
          type="button"
          data-cursor="hot"
          :aria-label="`Open dossier for ${film.title}, ${film.year}, ${film.runtime}`"
          @click="openFilm(i)"
          @mouseenter="onEnter($event, i)"
          @mouseleave="onLeave"
          @focus="onFocus($event, i)"
          @blur="onBlur"
        >
          <span class="film-row__num">{{ film.n }}</span>
          <span class="film-row__title">{{ film.title }}</span>
          <span class="film-row__meta"><b>{{ film.year }}</b> · {{ film.runtime }}</span>
          <span class="film-row__fmt">{{ film.format }}</span>
          <img class="film-row__thumb" :src="film.still" alt="" width="900" height="563" loading="lazy" />
          <span class="film-row__plus" aria-hidden="true"></span>
        </button>
      </li>
    </ol>

    <div
      class="film-preview"
      :class="{ 'is-on': previewOn, 'is-below': previewBelow }"
      :style="{ transform: `translate3d(${posX}px, ${posY}px, 0)` }"
      aria-hidden="true"
    >
      <div class="film-preview__card">
        <div class="film-preview__top">
          <span>Still preview · {{ active.n }} / 06</span>
          <span>{{ active.frameNote }}</span>
        </div>
        <div class="film-preview__img">
          <img :src="active.still" alt="" width="900" height="563" />
        </div>
        <div class="film-preview__cap">
          <span>{{ active.title }}</span>
          <span>{{ active.year }} · {{ active.runtime }}</span>
        </div>
        <i class="film-preview__corner film-preview__corner--tl"></i>
        <i class="film-preview__corner film-preview__corner--tr"></i>
        <i class="film-preview__corner film-preview__corner--bl"></i>
        <i class="film-preview__corner film-preview__corner--br"></i>
      </div>
    </div>
  </section>
</template>
