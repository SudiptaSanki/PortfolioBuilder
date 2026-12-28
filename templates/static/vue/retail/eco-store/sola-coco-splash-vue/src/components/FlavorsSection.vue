<script setup>
import { computed } from 'vue'
import { Check } from 'lucide-vue-next'
import { FLAVORS, FLAVOR_BY_ID } from '../data/catalog.js'
import CanArt from './CanArt.vue'

const props = defineProps({
  active: { type: String, default: 'raw' },
})
defineEmits(['select', 'open'])

const activeFlavor = computed(() => FLAVOR_BY_ID[props.active] || FLAVORS[0])
</script>

<template>
  <section id="flavors" class="section flavors" aria-labelledby="flavors-title">
    <div class="wrap">
      <header class="section-head reveal">
        <div>
          <h2 id="flavors-title" class="section-title">Three flavors, one press.</h2>
          <p class="section-lede">
            Every can starts with the same green coconut water from Veppal Grove. The only difference is what gets
            pressed in beside it.
          </p>
        </div>
        <p class="flavors__now" aria-live="polite">
          Showing in the hero
          <strong>{{ activeFlavor.fullName }}</strong>
        </p>
      </header>

      <ul class="flavor-grid">
        <li v-for="f in FLAVORS" :key="f.id" class="flavor-grid__item reveal">
          <article
            class="flavor-card"
            :class="{ 'is-active': active === f.id }"
            :style="{ '--card-bg': f.cardBg, '--card-ink': f.cardInk, '--card-accent': f.accent, '--card-deep': f.accentDeep }"
          >
            <button
              type="button"
              class="flavor-card__stage"
              :aria-pressed="active === f.id ? 'true' : 'false'"
              :aria-label="active === f.id ? `${f.fullName} is showing in the 3D can` : `Show ${f.fullName} in the 3D can`"
              @click="$emit('select', f.id)"
            >
              <CanArt :flavor="f" />
              <span v-if="active === f.id" class="flavor-card__badge">
                <Check :size="14" :stroke-width="2.4" aria-hidden="true" />
                Showing
              </span>
            </button>

            <div class="flavor-card__body">
              <h3 class="flavor-card__name">{{ f.fullName }}</h3>
              <p class="flavor-card__tag">{{ f.tagline }}</p>
              <p class="flavor-card__notes">{{ f.notes }}</p>
              <ul class="flavor-card__facts">
                <li>{{ f.facts.volume }}</li>
                <li>{{ f.facts.kcal }} kcal</li>
                <li>{{ f.facts.potassium }} mg potassium</li>
              </ul>
              <button type="button" class="link-quiet flavor-card__more" @click="$emit('open', f.id)">
                Nutrition &amp; ingredients
              </button>
            </div>
          </article>
        </li>
      </ul>
    </div>
  </section>
</template>
