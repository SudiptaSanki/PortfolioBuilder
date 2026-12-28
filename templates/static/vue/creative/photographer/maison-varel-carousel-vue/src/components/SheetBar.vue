<script setup>
import { X } from 'lucide-vue-next'

defineProps({
  label: { type: String, default: '' },
  context: { type: String, default: '' },
  closeLabel: { type: String, default: 'Close' },
})
defineEmits(['close'])
</script>

<template>
  <header class="sheet-bar">
    <a class="sheet-word" href="#/" aria-label="Maison Varel — back to selected work">Maison Varel</a>
    <p class="sheet-label tabular">{{ label }}</p>
    <div class="sheet-bar-right">
      <span v-if="context" class="sheet-context">{{ context }}</span>
      <button type="button" class="round-btn sheet-close" :aria-label="closeLabel" @click="$emit('close')">
        <X :size="18" :stroke-width="1.5" aria-hidden="true" />
      </button>
    </div>
  </header>
</template>
