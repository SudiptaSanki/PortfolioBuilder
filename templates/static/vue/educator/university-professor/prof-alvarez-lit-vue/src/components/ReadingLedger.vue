<script setup>
import { ref } from 'vue'
import { LEDGER } from '../data/ledger'
import { requestSeminar } from '../composables/useSeminarsState'
import { useAudio } from '../composables/useAudio'

const { playKey, playPage } = useAudio()
const openIdx = ref(0)

function toggle(i) {
  openIdx.value = openIdx.value === i ? -1 : i
  playKey(0.6)
}

function openCard(row) {
  playPage()
  requestSeminar(row.seminarId)
}
</script>

<template>
  <ol class="ledger-list" data-ledger>
    <li v-for="(row, i) in LEDGER" :key="row.code + row.week" class="led-row" :class="{ open: openIdx === i }">
      <button
        type="button"
        class="led-btn"
        :aria-expanded="openIdx === i"
        :aria-controls="`led-detail-${i}`"
        :data-ledger-row="i"
        @click="toggle(i)"
      >
        <span class="led-week">
          {{ row.week }}
          <small>{{ row.dates }}</small>
        </span>
        <span class="led-main">
          <span class="led-code">{{ row.code }} <i>·</i> {{ row.room }}</span>
          <span class="led-title">{{ row.title }}</span>
          <span class="led-author">{{ row.author }}</span>
        </span>
        <span class="led-status" :class="row.status === 'Annotated' ? 'is-ann' : 'is-set'">{{ row.status }}</span>
        <span class="led-plus" aria-hidden="true"><span></span><span></span></span>
      </button>
      <div v-show="openIdx === i" :id="`led-detail-${i}`" class="led-detail">
        <p class="led-note">{{ row.note }}</p>
        <p class="led-edition">{{ row.edition }}</p>
        <button type="button" class="text-link led-go" :data-ledger-go="row.seminarId" @click="openCard(row)">
          Open the {{ row.code }} seminar card <span aria-hidden="true">→</span>
        </button>
      </div>
    </li>
  </ol>
</template>
