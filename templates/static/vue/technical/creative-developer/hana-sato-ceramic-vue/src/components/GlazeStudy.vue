<script setup>
import { computed, ref } from 'vue'
import { GLAZES } from '../data/pieces.js'

const props = defineProps({
  modelValue: { type: String, default: 'celadon' },
})
const emit = defineEmits(['select'])

const active = computed(() => GLAZES.find((g) => g.id === props.modelValue) || GLAZES[0])
const tabs = ref([])

function select(id) {
  emit('select', id)
}

function onKey(e) {
  const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End']
  if (!keys.includes(e.key)) return
  e.preventDefault()
  const idx = GLAZES.findIndex((g) => g.id === props.modelValue)
  let next = idx
  if (e.key === 'ArrowRight') next = (idx + 1) % GLAZES.length
  if (e.key === 'ArrowLeft') next = (idx - 1 + GLAZES.length) % GLAZES.length
  if (e.key === 'Home') next = 0
  if (e.key === 'End') next = GLAZES.length - 1
  emit('select', GLAZES[next].id)
  tabs.value[next]?.focus()
}
</script>

<template>
  <section id="glaze" class="glaze" aria-labelledby="glaze-title">
    <div class="wrap glaze__inner">
      <div class="glaze__head" v-reveal>
        <p class="eyebrow"><span class="eyebrow__rule"></span>01 — The Glaze Study</p>
        <h2 id="glaze-title" class="glaze__title">Four glazes, one stoneware body.</h2>
        <p class="glaze__lede">Choose a name below and the bowl changes in front of you. Drag anywhere on the vessel to turn it in your hand.</p>
      </div>

      <div class="glaze__dock" v-reveal="120">
        <div class="glaze__tabs" role="tablist" aria-label="Glaze">
          <button
            v-for="g in GLAZES"
            :key="g.id"
            :ref="(el) => (tabs[GLAZES.indexOf(g)] = el)"
            class="glaze-tab"
            :class="{ 'is-active': g.id === modelValue }"
            type="button"
            role="tab"
            :id="`glaze-tab-${g.id}`"
            :data-glaze="g.id"
            :aria-selected="g.id === modelValue ? 'true' : 'false'"
            :tabindex="g.id === modelValue ? 0 : -1"
            @click="select(g.id)"
            @keydown="onKey"
          >
            <span class="glaze-tab__label">{{ g.name }}</span>
            <span class="glaze-tab__rule" aria-hidden="true"></span>
          </button>
        </div>
        <p class="glaze__note" role="status" aria-live="polite" data-testid="glaze-note">{{ active.line }}</p>
      </div>
    </div>
  </section>
</template>
