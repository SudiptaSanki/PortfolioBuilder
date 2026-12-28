<script setup>
import { ref } from 'vue'
import { LEDGER } from '../data/ledger'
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
  openIds.value = LEDGER.map((e) => e.id)
  playBlip(740, 0.6)
}

function collapseAll() {
  openIds.value = []
  playBlip(520, 0.6)
}
</script>

<template>
  <div class="ledger">
    <div class="ledger-bar">
      <p class="ledger-count mono">
        {{ LEDGER.length }} INSTRUMENTS · CYCLE I–VI · 1961–1968 · RIDGE, LAB &amp; SALAR
      </p>
      <div class="ledger-actions">
        <button class="btn btn-sm btn-ghost" type="button" @click="expandAll">Expand all</button>
        <button class="btn btn-sm btn-ghost" type="button" @click="collapseAll">Collapse all</button>
      </div>
    </div>

    <ol class="ledger-list">
      <li v-for="e in LEDGER" :key="e.id" class="ledger-row" :class="{ 'is-open': isOpen(e.id) }">
        <button
          class="ledger-head"
          type="button"
          :aria-expanded="isOpen(e.id) ? 'true' : 'false'"
          :aria-controls="`tel-${e.id}`"
          @click="toggle(e.id)"
        >
          <span class="l-code mono">{{ e.code }}</span>
          <span class="l-year mono">{{ e.year }}</span>
          <span class="l-title">{{ e.title }}</span>
          <span class="l-tag mono">{{ e.tag }}</span>
          <span class="l-plus" aria-hidden="true"></span>
        </button>

        <div :id="`tel-${e.id}`" class="ledger-body" v-show="isOpen(e.id)">
          <div class="ledger-body-in">
            <p class="ledger-sum">{{ e.summary }}</p>

            <dl class="ledger-meta">
              <div v-for="(v, k) in e.meta" :key="k">
                <dt class="mono">{{ k }}</dt>
                <dd>{{ v }}</dd>
              </div>
            </dl>

            <ul class="ledger-findings">
              <li v-for="f in e.findings" :key="f">{{ f }}</li>
            </ul>

            <div class="ledger-bottom">
              <div class="ledger-metrics">
                <div v-for="m in e.metrics" :key="m.k" class="ledger-metric">
                  <span class="m-k mono">{{ m.k }}</span>
                  <span class="m-v display">{{ m.v }}</span>
                </div>
              </div>
              <p class="ledger-sem mono">
                <span>SEMINAR</span>
                {{ e.seminar }}
                <a class="tlink" href="#/seminars">Catalogue <span aria-hidden="true">→</span></a>
              </p>
            </div>
          </div>
        </div>
      </li>
    </ol>
  </div>
</template>
