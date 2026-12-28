<script setup>
import { ref } from 'vue';
import { EXHIBITIONS, PRESS } from '../data/portfolio.js';

const props = defineProps({
  narrow: { type: Boolean, default: false },
});
defineEmits(['tearsheet']);

const tab = ref('shows');
</script>

<template>
  <div
    class="spread"
    :class="{ 'is-narrow': narrow }"
    role="region"
    aria-label="Exhibitions and press"
    data-spread
  >
    <div v-if="narrow" class="spread-tabs" role="tablist" aria-label="Spread pages">
      <button
        type="button"
        role="tab"
        class="spread-tab"
        :class="{ 'is-on': tab === 'shows' }"
        :aria-selected="tab === 'shows'"
        data-tab="shows"
        @click="tab = 'shows'"
      >
        Exhibitions
      </button>
      <button
        type="button"
        role="tab"
        class="spread-tab"
        :class="{ 'is-on': tab === 'press' }"
        :aria-selected="tab === 'press'"
        data-tab="press"
        @click="tab = 'press'"
      >
        Press
      </button>
    </div>

    <div class="spread-pages">
      <section
        class="page page-left"
        :class="{ 'is-hidden': narrow && tab !== 'shows' }"
        aria-labelledby="spread-shows"
        data-page="shows"
      >
        <p class="page-run">Contact sheets · vol. II — Lyon</p>
        <h2 id="spread-shows" class="page-title">Exhibitions</h2>

        <h3 class="page-sub">Solo</h3>
        <ol class="show-list">
          <li v-for="e in EXHIBITIONS.solo" :key="e.title + e.year" class="show-row">
            <span class="show-year">{{ e.year }}</span>
            <span class="show-main">
              <span class="show-title">{{ e.title }}</span>
              <span class="show-venue">{{ e.venue }}, {{ e.city }}</span>
              <span class="show-note">{{ e.note }}</span>
            </span>
          </li>
        </ol>

        <h3 class="page-sub page-sub--tight">Group</h3>
        <ol class="show-list show-list--group">
          <li v-for="e in EXHIBITIONS.group" :key="e.title + e.year" class="show-row show-row--group">
            <span class="show-year">{{ e.year }}</span>
            <span class="show-main">
              <span class="show-title">{{ e.title }}</span>
              <span class="show-venue">{{ e.venue }}, {{ e.city }}</span>
            </span>
          </li>
        </ol>
      </section>

      <section
        class="page page-right"
        :class="{ 'is-hidden': narrow && tab !== 'press' }"
        aria-labelledby="spread-press"
        data-page="press"
      >
        <p class="page-run">Press · selected clippings</p>
        <h2 id="spread-press" class="page-title">In print</h2>
        <ol class="press-list">
          <li v-for="p in PRESS" :key="p.quote" class="press-row">
            <blockquote class="press-quote">“{{ p.quote }}”</blockquote>
            <p class="press-source">{{ p.source }} <span class="press-year">{{ p.year }}</span></p>
          </li>
        </ol>
        <div class="press-foot">
          <p class="press-foot-line">Full press kit, print editions and the one-page CV are all on the tearsheet.</p>
          <button type="button" class="ink-btn" data-open-tearsheet @click="$emit('tearsheet')">
            Open tearsheet CV
          </button>
        </div>
      </section>
    </div>
  </div>
</template>
