<script setup>
import { computed } from 'vue'
import { px } from '../data/photos'
import { useOptics } from '../composables/useOptics'

const props = defineProps({
  edition: { type: Object, required: true },
  size: { type: String, default: 'barrel' }, // 'barrel' | 'detail'
  loading: { type: String, default: 'lazy' },
})

const { rgb } = useOptics()
const src = computed(() => px(props.edition.pexels, props.size === 'detail' ? 960 : 640))
const variant = computed(() => props.edition.poster?.variant || 'a')
const accent = computed(() => props.edition.poster?.accent || 'violet')
</script>

<template>
  <div
    class="sheet"
    :class="[`sheet--${variant}`, `sheet--accent-${accent}`, { 'sheet--detail': size === 'detail' }]"
    data-poster-sheet
  >
    <img
      class="sheet__img"
      :src="src"
      :alt="edition.alt"
      :loading="loading"
      decoding="async"
      draggable="false"
    />
    <span class="sheet__duo" aria-hidden="true"></span>
    <template v-if="rgb">
      <img class="sheet__rgb sheet__rgb--r" :src="src" alt="" aria-hidden="true" draggable="false" data-rgb-ghost />
      <img class="sheet__rgb sheet__rgb--c" :src="src" alt="" aria-hidden="true" draggable="false" data-rgb-ghost />
    </template>
    <span class="halftone" aria-hidden="true"></span>

    <span class="sheet__panel" aria-hidden="true"></span>
    <span class="sheet__head">{{ edition.poster.line1 }}</span>
    <span class="sheet__head2">{{ edition.poster.line2 }}</span>
    <span class="sheet__tag">{{ edition.poster.tag }}</span>
    <span class="sheet__block" aria-hidden="true"></span>
    <span class="sheet__meta">SABLE &amp; CLOTH · SC–{{ edition.no }} · 2026</span>
  </div>
</template>
