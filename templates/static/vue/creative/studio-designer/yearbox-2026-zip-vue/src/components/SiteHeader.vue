<script setup>
import { Volume2, VolumeX } from 'lucide-vue-next'

defineProps({
  soundOn: { type: Boolean, default: false },
})
defineEmits(['toggle-sound'])
</script>

<template>
  <header class="site-head">
    <div class="site-head__in">
      <a class="brand" href="#unzip" aria-label="Lumen Desk — Yearbox 2026, back to the top">
        <span class="brand__mark" aria-hidden="true">
          <svg viewBox="0 0 32 32" width="28" height="28" focusable="false">
            <rect x="2" y="2" width="28" height="28" rx="9" fill="#3F37C9" />
            <rect x="7" y="9" width="18" height="14" rx="4.5" fill="#FFFFFF" fill-opacity=".93" />
            <rect x="7" y="9" width="18" height="6" rx="3" fill="#6C5CE7" />
            <path d="M9.5 15.6h13" stroke="#3F37C9" stroke-width="1.8" stroke-dasharray="1.5 2.6" stroke-linecap="round" />
            <circle cx="22" cy="15.6" r="2.4" fill="#7FE0C8" />
          </svg>
        </span>
        <span class="brand__name">Lumen Desk</span>
        <span class="brand__tag">Yearbox 2026</span>
      </a>

      <nav class="site-nav" aria-label="Sections">
        <a href="#summary">Summary</a>
        <a href="#index">Index</a>
        <a href="#book" class="site-nav__cta">Book 2027</a>
      </nav>

      <button
        class="sound"
        type="button"
        :aria-pressed="soundOn"
        :aria-label="soundOn ? 'Turn sound off' : 'Turn sound on'"
        :title="soundOn ? 'Sound on — click to mute' : 'Sound off — click for soft clicks and a gentle zip'"
        @click="$emit('toggle-sound')"
      >
        <component :is="soundOn ? Volume2 : VolumeX" :size="18" :stroke-width="1.9" aria-hidden="true" />
        <span class="sound__label">{{ soundOn ? 'Sound on' : 'Sound off' }}</span>
      </button>
    </div>
  </header>
</template>
