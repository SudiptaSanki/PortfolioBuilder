<script setup>
import { ref, computed } from 'vue';
import { FileText } from 'lucide-vue-next';
import { ZINES, EXHIBITIONS, STOCKISTS } from '../data/riso.js';

const emit = defineEmits(['price']);

const tab = ref('zines');
const TABS = [
  { key: 'zines', label: 'Zines', count: ZINES.length },
  { key: 'exhibitions', label: 'Exhibitions', count: EXHIBITIONS.length },
  { key: 'stockists', label: 'Stockists', count: STOCKISTS.length },
];
const heading = computed(() => ({ zines: 'Zines', exhibitions: 'Exhibitions', stockists: 'Stockists' }[tab.value]));
const note = computed(() => ({
  zines: 'All six issues are A5 landscape, printed on uncoated white and saddle-stitched by hand. The bundle of six is $48.',
  exhibitions: 'Tables, walls and window shows from 2024 to 2026. The next outing is Alder Print Fair, table 14.',
  stockists: 'Want the zines on your shelf? Open the order slip for wholesale terms and the display pack.',
}[tab.value]));
</script>

<template>
  <div class="spread" role="region" aria-label="Zines, exhibitions and stockists" data-spread>
    <header class="spread-head">
      <div class="spread-run">
        <span>Vance Press · zine rack</span>
        <span>Portland · 2024 — 2026</span>
      </div>
      <div class="spread-top">
        <h2 class="spread-title">{{ heading }}</h2>
        <div class="spread-tabs" role="tablist" aria-label="Zine rack sections">
          <button
            v-for="t in TABS"
            :key="t.key"
            type="button"
            role="tab"
            class="spread-tab"
            :class="{ 'is-on': tab === t.key }"
            :aria-selected="tab === t.key"
            :data-tab="t.key"
            @click="tab = t.key"
          >
            {{ t.label }}
            <span class="spread-tab-n">{{ t.count }}</span>
          </button>
        </div>
      </div>
    </header>

    <div class="spread-body" role="tabpanel" :aria-label="heading">
      <ol v-if="tab === 'zines'" class="b-grid" data-panel-body="zines">
        <li v-for="z in ZINES" :key="z.title" class="b-card">
          <div class="b-card-top">
            <span class="b-code">{{ z.no }}</span>
            <span class="b-meta">{{ z.meta }}</span>
          </div>
          <h3 class="b-card-title">{{ z.title }}</h3>
          <p class="b-card-text">{{ z.detail }}</p>
        </li>
      </ol>

      <ol v-else-if="tab === 'exhibitions'" class="b-grid" data-panel-body="exhibitions">
        <li v-for="e in EXHIBITIONS" :key="e.title + e.year" class="b-card">
          <div class="b-card-top">
            <span class="b-code">{{ e.year }}</span>
            <span class="b-meta">{{ e.city }}</span>
          </div>
          <h3 class="b-card-title">{{ e.title }}</h3>
          <p class="b-card-venue">{{ e.venue }}</p>
          <p class="b-card-text">{{ e.note }}</p>
        </li>
      </ol>

      <ol v-else class="b-grid" data-panel-body="stockists">
        <li v-for="s in STOCKISTS" :key="s.name" class="b-card">
          <div class="b-card-top">
            <span class="b-code">shop</span>
            <span class="b-meta">{{ s.city }}</span>
          </div>
          <h3 class="b-card-title">{{ s.name }}</h3>
          <p class="b-card-text">{{ s.note }}</p>
        </li>
      </ol>
      <p class="b-note">{{ note }}</p>
    </div>

    <footer class="spread-foot">
      <p>Every issue, show and shop is on the 2027 edition price list — prices for zines, prints and commissions.</p>
      <button type="button" class="ink-btn spread-foot-btn" data-open-price @click="emit('price')">
        <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
        Edition price list
      </button>
    </footer>
  </div>
</template>
