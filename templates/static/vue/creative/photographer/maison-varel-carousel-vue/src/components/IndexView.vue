<script setup>
// Index Ledger — a crisp single-column typographic list of the eight plates.
// Desktop: hovering a row reveals a floating plate preview that follows the
// pointer (clamped to the viewport); keyboard focus pins the same preview to
// the right edge. Mobile / touch: each row carries its own small thumbnail.
import { ref, reactive, computed, watch, onMounted, onBeforeUnmount, nextTick } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import SiteHeader from './SiteHeader.vue'
import { PLATES } from '../data/plates.js'
import { SITE } from '../data/site.js'

const props = defineProps({
  active: { type: Boolean, default: false },
  inert: { type: Boolean, default: false },
})
const emit = defineEmits(['open', 'interact'])

const year = new Date().getFullYear()
const hoverCapable = ref(false)
const previewIndex = ref(null)
const previewMode = ref('pointer')
const pos = reactive({ x: 0, y: 0, w: 240, h: 300 })
let mql = null
let pointerInside = false

const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

const previewPlate = computed(() => (previewIndex.value === null ? null : PLATES[previewIndex.value]))

const previewStyle = computed(() => {
  const on = previewIndex.value !== null && !props.inert
  return {
    width: `${pos.w}px`,
    transform: `translate3d(${Math.round(pos.x)}px, ${Math.round(pos.y)}px, 0)`,
    opacity: on ? 1 : 0,
  }
})

function sizeFor(p) {
  const w = clamp(window.innerWidth * 0.2, 210, 320)
  return { w, h: Math.round(w / p.widthRatio) }
}

function placePointer(e) {
  const p = PLATES[previewIndex.value]
  if (!p) return
  const { w, h } = sizeFor(p)
  pos.w = w
  pos.h = h
  let x = e.clientX + 28
  if (x + w > window.innerWidth - 24) x = e.clientX - w - 28
  x = clamp(x, 16, window.innerWidth - w - 16)
  const y = clamp(e.clientY - h / 2, 16, Math.max(16, window.innerHeight - h - 42))
  pos.x = x
  pos.y = y
}

function placePinned() {
  const p = PLATES[previewIndex.value]
  if (!p) return
  const { w, h } = sizeFor(p)
  pos.w = w
  pos.h = h
  const side = clamp(window.innerWidth * 0.06, 24, 96)
  pos.x = window.innerWidth - w - side
  pos.y = Math.round(window.innerHeight / 2 - h / 2)}

function hidePreview() {
  previewIndex.value = null
  pointerInside = false
}

function onRowEnter(i, e) {
  if (!props.active || props.inert || !hoverCapable.value) return
  if (e && e.pointerType === 'touch') return
  pointerInside = true
  previewMode.value = 'pointer'
  previewIndex.value = i
  placePointer(e)
  emit('interact')
}

function onRowMove(e) {
  if (previewIndex.value === null || previewMode.value !== 'pointer') return
  if (!pointerInside) return
  placePointer(e)
}

function onLedgerLeave() {
  if (previewMode.value === 'pointer') hidePreview()
}

function onRowFocus(i) {
  if (!props.active || props.inert || !hoverCapable.value) return
  if (pointerInside) return // mouse click focus shouldn't switch to pinned mode
  previewMode.value = 'key'
  previewIndex.value = i
  placePinned()
}

function onRowBlur() {
  if (previewMode.value === 'key') hidePreview()
}

function onResize() {
  if (previewIndex.value === null) return
  if (previewMode.value === 'key') placePinned()
}

watch(
  () => props.inert,
  (v) => {
    if (v) hidePreview()
  }
)
watch(
  () => props.active,
  (v) => {
    if (!v) hidePreview()
  }
)

onMounted(async () => {
  mql = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null
  hoverCapable.value = !!(mql && mql.matches)
  window.addEventListener('resize', onResize)
  await nextTick()
  if (typeof window !== 'undefined') {
    window.__mv = window.__mv || {}
    window.__mv.index = {
      getState: () => ({
        hoverCapable: hoverCapable.value,
        previewIndex: previewIndex.value,
        previewMode: previewMode.value,
        pos: { ...pos },
      }),
      hidePreview,
    }
  }
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', onResize)
  if (typeof window !== 'undefined' && window.__mv) window.__mv.index = null
})
</script>

<template>
  <div class="index-view" :class="{ 'is-active': active }">
    <SiteHeader active="index" :from-index="true" />

    <main class="index-scroll" aria-label="Index of works">
      <div class="index-inner">
        <header class="index-head">
          <p class="index-kicker">Index</p>
          <h1 class="index-title">Selected works</h1>
          <p class="index-sub">
            Eight plates, <span class="tabular">2022–2026</span>. Architecture, industry, sculpture and
            still life. Open a title to read the case study.
          </p>
        </header>

        <ol class="ledger" @pointerleave="onLedgerLeave">
          <li v-for="(p, i) in PLATES" :key="p.slug" class="ledger-item" :style="{ '--i': i }">
            <button
              type="button"
              class="ledger-row"
              :aria-label="`Open case study: ${p.title}, ${p.discipline}, ${p.year}`"
              @click="emit('open', p.slug)"
              @pointerenter="onRowEnter(i, $event)"
              @pointermove="onRowMove($event)"
              @focus="onRowFocus(i)"
              @blur="onRowBlur()"
            >
              <span class="row-no tabular">{{ p.no }}</span>
              <span class="row-title">{{ p.title }}</span>
              <span class="row-thumb" aria-hidden="true">
                <img :src="p.image" alt="" :style="{ objectPosition: p.cardPosition }" draggable="false" />
              </span>
              <span class="row-disc">{{ p.discipline }}</span>
              <span class="row-year tabular">{{ p.year }}</span>
              <ArrowUpRight class="row-arrow" :size="19" :stroke-width="1.5" aria-hidden="true" />
            </button>
          </li>
        </ol>

        <footer class="index-foot">
          <p>© <span class="tabular">{{ year }}</span> Maison Varel, Antwerp</p>
          <p class="index-foot-links">
            <a :href="`mailto:${SITE.email}`">{{ SITE.email }}</a>
            <a href="#/" class="index-back">Back to the carousel</a>
          </p>
        </footer>
      </div>
    </main>

    <Teleport to="body">
      <div
        v-if="hoverCapable"
        class="index-preview"
        :class="{ 'is-on': previewIndex !== null && !inert, 'is-key': previewMode === 'key' }"
        :style="previewStyle"
        aria-hidden="true"
      >
        <div class="index-preview-frame" :style="{ aspectRatio: previewPlate ? previewPlate.aspect : '4 / 5' }">
          <img
            v-if="previewPlate"
            :src="previewPlate.image"
            alt=""
            :style="{ objectPosition: previewPlate.cardPosition }"
            draggable="false"
          />
        </div>
        <p v-if="previewPlate" class="index-preview-cap">
          <span class="tabular">{{ previewPlate.no }}</span>
          <span>{{ previewPlate.title }}</span>
        </p>
      </div>
    </Teleport>
  </div>
</template>
