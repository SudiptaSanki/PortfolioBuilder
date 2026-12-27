<script setup>
import { ref } from 'vue'
import { EXPEDITIONS } from '../data/expeditions'
import { useAudio } from '../composables/useAudio'

const { playBlip } = useAudio()
const openIds = ref([])

const isOpen = (id) => openIds.value.includes(id)

function toggle(id) {
  if (isOpen(id)) openIds.value = openIds.value.filter((x) => x !== id)
  else openIds.value = [...openIds.value, id]
  playBlip(660, 0.6)
}

function expandAll() {
  openIds.value = EXPEDITIONS.map((e) => e.id)
  playBlip(720, 0.6)
}

function collapseAll() {
  openIds.value = []
  playBlip(520, 0.6)
}
</script>

<template>
  <div class="ledger">
    <div class="ledger-bar">
      <p class="ledger-count mono">8 EXPEDITIONS · 2019–2026 · R/V KUROSHIO DAWN &amp; SHORE SKIFFS</p>
      <div class="ledger-actions">
        <button class="btn btn-sm btn-ghost" type="button" @click="expandAll">Expand all</button>
        <button class="btn btn-sm btn-ghost" type="button" @click="collapseAll">Collapse all</button>
      </div>
    </div>

    <ol class="ledger-list">
      <li v-for="e in EXPEDITIONS" :key="e.id" class="ledger-row" :class="{ 'is-open': isOpen(e.id) }">
        <button
          class="ledger-head"
          type="button"
          :aria-expanded="isOpen(e.id) ? 'true' : 'false'"
          :aria-controls="`exp-${e.id}`"
          @click="toggle(e.id)"
        >
          <span class="l-code mono">{{ e.code }}</span>
          <span class="l-year mono">{{ e.year }}</span>
          <span class="l-title display">{{ e.title }}</span>
          <span class="l-tag mono">{{ e.tag }}</span>
          <span class="l-plus" aria-hidden="true"></span>
        </button>

        <div :id="`exp-${e.id}`" class="ledger-body" v-show="isOpen(e.id)">
          <div class="ledger-body-in">
            <p class="ledger-sum">{{ e.summary }}</p>

            <dl class="ledger-meta">
              <div>
                <dt class="mono">Vessel</dt>
                <dd>{{ e.vessel }}</dd>
              </div>
              <div>
                <dt class="mono">Site</dt>
                <dd>{{ e.site }}</dd>
              </div>
              <div>
                <dt class="mono">Depth</dt>
                <dd>{{ e.depth }}</dd>
              </div>
              <div>
                <dt class="mono">Logged</dt>
                <dd>{{ e.year }}</dd>
              </div>
            </dl>

            <ul class="ledger-findings">
              <li v-for="f in e.findings" :key="f">{{ f }}</li>
            </ul>

            <div class="ledger-metrics">
              <div v-for="m in e.metrics" :key="m.k" class="ledger-metric">
                <span class="m-k mono">{{ m.k }}</span>
                <span class="m-v display">{{ m.v }}</span>
              </div>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>
