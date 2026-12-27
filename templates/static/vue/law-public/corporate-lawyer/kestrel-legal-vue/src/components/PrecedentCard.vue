<script setup>
import { ref, computed } from 'vue'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  item: { type: Object, required: true },
  total: { type: Number, default: 12 },
})

const { playGavel, playTick } = useAudio()

const flipped = ref(false)

const CAT_LABEL = {
  copyright: 'Copyright',
  patent: 'Patent',
  media: 'Media',
  ai: 'AI-Rights',
}
const catLabel = computed(() => CAT_LABEL[props.item.category] || props.item.category)

function flip() {
  flipped.value = !flipped.value
  if (flipped.value) playGavel(0.45)
  else playTick(0.55)
}
</script>

<template>
  <article
    class="precedent-card"
    :class="{ 'is-flipped': flipped }"
    :data-precedent="item.id"
    :data-cat="item.category"
  >
    <button
      type="button"
      class="card-toggle"
      :aria-pressed="flipped"
      :aria-label="
        flipped
          ? `Case brief ${item.no}: ${item.short} — showing holding. Press to return to the cover.`
          : `Case brief ${item.no}: ${item.short}. Press to read the holding.`
      "
      :data-flip="item.id"
      @click="flip"
    >
      <span class="card-inner">
        <!-- Front cover -->
        <span class="face face-front" :aria-hidden="flipped ? 'true' : undefined">
          <span class="pc-top">
            <span class="pc-no mono">{{ item.no }} / {{ total }}</span>
            <span class="pc-cat" :data-cat="item.category">{{ catLabel }}</span>
          </span>
          <span class="pc-cite mono">{{ item.cite }}</span>
          <span class="pc-rule" aria-hidden="true"></span>
          <span class="pc-name">{{ item.name }}</span>
          <span class="pc-qblock">
            <span class="pc-label mono">Question</span>
            <span class="pc-q">{{ item.question }}</span>
          </span>
          <span class="pc-hint">
            Flip for the brief <i aria-hidden="true">→</i>
          </span>
        </span>

        <!-- Back: the brief -->
        <span class="face face-back" :aria-hidden="flipped ? undefined : 'true'" data-brief-back>
          <span class="pc-top">
            <span class="pc-no mono">{{ item.no }} · Brief</span>
            <span class="pc-cat" :data-cat="item.category">{{ catLabel }}</span>
          </span>
          <span class="pc-name pc-name-sm">{{ item.short }}</span>
          <span class="pc-block">
            <span class="pc-label mono">Held</span>
            <span class="pc-text">{{ item.held }}</span>
          </span>
          <span class="pc-block">
            <span class="pc-label mono">Statutory hook</span>
            <span class="pc-text pc-text-sm">{{ item.hook }}</span>
          </span>
          <span class="pc-block">
            <span class="pc-label mono">Practice note</span>
            <span class="pc-text pc-text-sm">{{ item.note }}</span>
          </span>
          <span class="pc-tags">
            <span v-for="t in item.tags" :key="t" class="chip-mini">{{ t }}</span>
          </span>
          <span class="pc-hint pc-hint-back">
            Flip back <i aria-hidden="true">↩</i>
          </span>
        </span>
      </span>
    </button>
  </article>
</template>
