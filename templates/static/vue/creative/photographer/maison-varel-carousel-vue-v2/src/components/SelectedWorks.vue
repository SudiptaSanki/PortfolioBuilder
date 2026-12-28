<script setup>
// #index — Selected Works Ledger.
// Same eight plates as the hero carousel, with a discipline filter (All,
// Architecture, Still Life, Industry). On desktop the hovered or focused plate
// previews in its own dedicated right-hand column, in the grid flow, so it can
// never sit on top of the Discipline column the way a floating card does.
// On mobile each row carries its own inline 4:5 thumbnail.
import { ref, computed, watch, onMounted, nextTick } from 'vue'
import { PLATE_GROUPS, platesInGroup } from '../data/plates.js'

const emit = defineEmits(['open'])

const filter = ref('all')
const hoverSlug = ref(null)

const visible = computed(() => platesInGroup(filter.value))
const defaultSlug = computed(() => (visible.value[0] ? visible.value[0].slug : null))
const previewPlate = computed(() => {
  const list = visible.value
  if (!list.length) return null
  if (hoverSlug.value) {
    const hit = list.find((p) => p.slug === hoverSlug.value)
    if (hit) return hit
  }
  return list[0]
})

function setFilter(id) {
  if (filter.value === id) return
  filter.value = id
  hoverSlug.value = null
}

function onRowEnter(p, e) {
  if (e && e.pointerType === 'touch') return
  hoverSlug.value = p.slug
}
function onRowLeave(p) {
  if (hoverSlug.value === p.slug) hoverSlug.value = null
}
function onRowFocus(p) {
  hoverSlug.value = p.slug
}
function onRowBlur(p) {
  if (hoverSlug.value === p.slug) hoverSlug.value = null
}
function open(p) {
  emit('open', p.slug, 'index')
}

onMounted(async () => {
  await nextTick()
  if (typeof window !== 'undefined') {
    window.__mv = window.__mv || {}
    window.__mv.index = {
      getState: () => ({
        filter: filter.value,
        visible: visible.value.map((p) => p.slug),
        preview: previewPlate.value ? previewPlate.value.slug : null,
        defaultSlug: defaultSlug.value,
        hoverSlug: hoverSlug.value,
      }),
      setFilter,
    }
  }
})

watch(
  () => visible.value.length,
  () => {
    if (hoverSlug.value && !visible.value.some((p) => p.slug === hoverSlug.value)) hoverSlug.value = null
  }
)
</script>

<template>
  <section id="index" class="section index-section" data-section="index" aria-labelledby="index-title">
    <div class="section-inner">
      <header class="section-head" data-reveal>
        <h2 id="index-title" class="section-title">Selected works</h2>
        <p class="section-sub">
          Eight plates made between <span class="tabular">2022</span> and <span class="tabular">2026</span>, across
          architecture, industry, sculpture and still life. Open a title to read the case study.
        </p>
      </header>

      <div class="filter-row" role="group" aria-label="Filter plates by discipline" data-reveal>
        <button
          v-for="g in PLATE_GROUPS"
          :key="g.id"
          type="button"
          class="filter-btn"
          :class="{ 'is-active': filter === g.id }"
          :aria-pressed="filter === g.id ? 'true' : 'false'"
          :data-filter="g.id"
          @click="setFilter(g.id)"
        >
          {{ g.label }}
        </button>
        <p class="filter-count tabular" aria-live="polite">
          {{ visible.length }} {{ visible.length === 1 ? 'plate' : 'plates' }}
        </p>
      </div>

      <div class="index-layout">
        <ol class="ledger" :key="filter">
          <li v-for="(p, i) in visible" :key="p.slug" class="ledger-item" :style="{ '--i': i }">
            <button
              type="button"
              class="ledger-row"
              :data-slug="p.slug"
              :aria-label="`Open case study: ${p.title}, ${p.discipline}, ${p.year}`"
              @click="open(p)"
              @pointerenter="onRowEnter(p, $event)"
              @pointerleave="onRowLeave(p)"
              @focus="onRowFocus(p)"
              @blur="onRowBlur(p)"
            >
              <span class="row-no tabular">{{ p.no }}</span>
              <span class="row-title">{{ p.title }}</span>
              <span class="row-disc">{{ p.discipline }}</span>
              <span class="row-year tabular">{{ p.year }}</span>
              <span class="row-thumb" aria-hidden="true">
                <img :src="p.image" alt="" :style="{ objectPosition: p.cardPosition }" draggable="false" />
              </span>
            </button>
          </li>
        </ol>

        <aside class="index-preview-col" aria-hidden="true">
          <div class="index-preview-frame">
            <Transition name="pv" mode="out-in">
              <img
                v-if="previewPlate"
                :key="previewPlate.slug"
                :src="previewPlate.image"
                alt=""
                :style="{ objectPosition: previewPlate.cardPosition }"
                draggable="false"
              />
            </Transition>
          </div>
          <p v-if="previewPlate" class="index-preview-cap">
            <span class="pv-no tabular">{{ previewPlate.no }}</span>
            <span class="pv-title">{{ previewPlate.title }}</span>
            <span class="pv-meta">{{ previewPlate.discipline }}, {{ previewPlate.year }}</span>
          </p>
        </aside>
      </div>
    </div>
  </section>
</template>
