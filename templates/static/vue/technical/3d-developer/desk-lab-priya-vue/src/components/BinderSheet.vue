<script setup>
import { ref, computed } from 'vue';
import { FileText } from 'lucide-vue-next';
import { PROTOCOLS, DATASETS, OPEN_CODE } from '../data/lab.js';

defineProps({
  narrow: { type: Boolean, default: false },
});
const emit = defineEmits(['cv']);

const tab = ref('protocols');
const TABS = [
  { key: 'protocols', label: 'Protocols', count: PROTOCOLS.length },
  { key: 'datasets', label: 'Datasets', count: DATASETS.length },
  { key: 'code', label: 'Open code', count: OPEN_CODE.length },
];
const heading = computed(() => ({
  protocols: 'Protocols',
  datasets: 'Datasets',
  code: 'Open code',
}[tab.value]));
</script>

<template>
  <div class="spread" role="region" aria-label="Protocols, datasets and open code" data-spread>
    <header class="spread-head">
      <div class="spread-run">
        <span>Lab protocols · vol. IV</span>
        <span>Nair Lab · 2024 — 2026</span>
      </div>
      <div class="spread-top">
        <h2 class="spread-title">{{ heading }}</h2>
        <div class="spread-tabs" role="tablist" aria-label="Binder sections">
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
      <ol v-if="tab === 'protocols'" class="b-grid" data-panel-body="protocols">
        <li v-for="p in PROTOCOLS" :key="p.code" class="b-card">
          <div class="b-card-top">
            <span class="b-code">{{ p.code }}</span>
            <span class="b-meta">{{ p.meta }}</span>
          </div>
          <h3 class="b-card-title">{{ p.title }}</h3>
          <p class="b-card-text">{{ p.detail }}</p>
        </li>
      </ol>

      <ol v-else-if="tab === 'datasets'" class="b-grid" data-panel-body="datasets">
        <li v-for="d in DATASETS" :key="d.name" class="b-card">
          <div class="b-card-top">
            <span class="b-code">data</span>
            <span class="b-meta">{{ d.meta }}</span>
          </div>
          <h3 class="b-card-title">{{ d.name }}</h3>
          <p class="b-card-text">{{ d.detail }}</p>
          <p class="b-doi">doi:{{ d.doi }} <span>· placeholder</span></p>
        </li>
      </ol>

      <ol v-else class="b-grid" data-panel-body="code">
        <li v-for="c in OPEN_CODE" :key="c.name" class="b-card">
          <div class="b-card-top">
            <span class="b-code">{{ c.lang }}</span>
            <span class="b-meta">{{ c.meta }}</span>
          </div>
          <h3 class="b-card-title">{{ c.name }}</h3>
          <p class="b-card-text">{{ c.detail }}</p>
          <p class="b-cmd"><code>{{ c.line }}</code></p>
        </li>
      </ol>
      <p class="b-note">{{
        tab === 'protocols'
          ? 'Signed off by Dr. Priya Nair · next review March 2027 · bench 04'
          : tab === 'datasets'
            ? 'All datasets are deposited under CC BY 4.0; raw stacks are archived for ten years.'
            : 'All four tools are MIT-licensed and accept pull requests.'
      }}</p>
    </div>

    <footer class="spread-foot">
      <p>Every protocol, dataset and repository is listed on the academic CV.</p>
      <button type="button" class="ink-btn spread-foot-btn" data-open-cv @click="emit('cv')">
        <FileText :size="15" :stroke-width="1.9" aria-hidden="true" />
        Academic CV
      </button>
    </footer>
  </div>
</template>
