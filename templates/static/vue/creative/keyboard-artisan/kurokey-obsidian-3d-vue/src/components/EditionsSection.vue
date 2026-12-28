<script setup>
import { ArrowUpRight } from 'lucide-vue-next'
import { EDITIONS } from '../data/catalog.js'
import EditionLayout from './EditionLayout.vue'

const emit = defineEmits(['open'])
</script>

<template>
  <section id="editions" class="section editions" aria-labelledby="editions-title">
    <div class="wrap">
      <header class="section-head reveal">
        <h2 id="editions-title" class="section-title">Four boards,<br /><em>one set of hands.</em></h2>
        <p class="section-lede">
          Every edition shares the same cast glass, the same gasket-mounted aluminum case and the same 0.4 mm chamfer. What changes is how much board you want and how it should sound.
        </p>
      </header>

      <div class="editions__grid">
        <article
          v-for="(b, i) in EDITIONS"
          :key="b.id"
          class="edition-card reveal"
          :style="{ '--edition-accent': b.accent, '--reveal-delay': `${i * 70}ms` }"
        >
          <div class="edition-card__art">
            <EditionLayout :layout-key="b.layoutKey" />
          </div>

          <div class="edition-card__body">
            <p class="edition-card__meta mono">
              <span>{{ b.specs.Layout }}</span>
              <span>from ${{ b.price }}</span>
            </p>
            <h3 class="edition-card__name">{{ b.name }}</h3>
            <p class="edition-card__tagline">{{ b.tagline }}</p>
            <p class="edition-card__more">
              Spec sheet
              <ArrowUpRight :size="16" :stroke-width="1.8" aria-hidden="true" />
            </p>
          </div>

          <button type="button" class="edition-card__open" @click="emit('open', b.id)">
            <span class="sr-only">Open the {{ b.name }} spec sheet</span>
          </button>
        </article>
      </div>
    </div>
  </section>
</template>
