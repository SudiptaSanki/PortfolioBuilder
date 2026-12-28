<script setup>
import { ref } from 'vue';
import { X, ChevronDown } from 'lucide-vue-next';
import { PRESS, DRUMS } from '../data/riso.js';

const emit = defineEmits(['close']);
const openKey = ref('press');

function toggle(key) {
  openKey.value = openKey.value === key ? null : key;
}
</script>

<template>
  <aside class="panel press-panel" role="region" aria-label="Press specs, papers and process" data-panel="press">
    <button type="button" class="panel-close" aria-label="Close press specs, papers and process" data-panel-close @click="emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>
    <header class="panel-head">
      <p class="panel-meta">Press specs · papers · process</p>
      <h2 class="panel-title">How the ink gets on the paper</h2>
      <p class="panel-lede">
        One rebuilt two-drum stencil duplicator, four soy inks and a lot of uncoated white sheet. Six sections, from the drum to the dry rack.
      </p>
      <ul class="press-chips" aria-label="Inks in the studio">
        <li v-for="d in DRUMS" :key="d.key" class="press-chip" :style="{ '--ink': d.hex }">
          <span class="press-chip-dot" aria-hidden="true" />{{ d.short }} <em>{{ d.code }}</em>
        </li>
        <li class="press-chip" style="--ink: #00A95C"><span class="press-chip-dot" aria-hidden="true" />Green <em>K-04</em></li>
      </ul>
    </header>

    <div class="panel-scroll">
      <div class="acc" data-accordion>
        <section
          v-for="(sec, i) in PRESS"
          :key="sec.key"
          class="acc-item"
          :class="{ 'is-open': openKey === sec.key }"
        >
          <h3 class="acc-h">
            <button
              type="button"
              class="acc-btn"
              :aria-expanded="openKey === sec.key"
              :aria-controls="`acc-body-${sec.key}`"
              :id="`acc-btn-${sec.key}`"
              :data-acc="sec.key"
              @click="toggle(sec.key)"
            >
              <span class="acc-num" aria-hidden="true">{{ String(i + 1).padStart(2, '0') }}</span>
              <span class="acc-titles">
                <span class="acc-title">{{ sec.title }}</span>
                <span class="acc-lede">{{ sec.lede }}</span>
              </span>
              <ChevronDown class="acc-chev" :size="18" :stroke-width="2.1" aria-hidden="true" />
            </button>
          </h3>
          <div
            :id="`acc-body-${sec.key}`"
            class="acc-body"
            role="region"
            :aria-labelledby="`acc-btn-${sec.key}`"
            :inert="openKey !== sec.key || undefined"
          >
            <div class="acc-body-in">
              <p class="acc-text">{{ sec.body }}</p>
              <dl class="acc-facts">
                <div v-for="f in sec.facts" :key="f[0]">
                  <dt>{{ f[0] }}</dt>
                  <dd>{{ f[1] }}</dd>
                </div>
              </dl>
            </div>
          </div>
        </section>
      </div>
    </div>
  </aside>
</template>
