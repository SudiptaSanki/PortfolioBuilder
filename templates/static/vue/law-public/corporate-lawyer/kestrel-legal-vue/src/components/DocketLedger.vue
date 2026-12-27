<script setup>
import { ref, computed, watch } from 'vue'
import { DOCKET, DOCKET_TABS, DOCKET_COUNT_BY_CAT } from '../data/docket'
import { BENCH_BY_ID } from '../data/benches'
import { useAudio } from '../composables/useAudio'

const { playGavel, playTick } = useAudio()

const activeTab = ref('all')
const openId = ref(null)

const rows = computed(() =>
  activeTab.value === 'all' ? DOCKET : DOCKET.filter((d) => d.category === activeTab.value)
)
const activeLabel = computed(() => DOCKET_TABS.find((t) => t.id === activeTab.value)?.label || 'All benches')

function setTab(id) {
  if (activeTab.value === id) return
  activeTab.value = id
  playTick(0.55)
}

function toggle(row) {
  openId.value = openId.value === row.id ? null : row.id
  if (openId.value) playGavel(0.5)
}

watch(activeTab, () => {
  openId.value = null
})

function benchShort(id) {
  return BENCH_BY_ID[id]?.short || id
}
</script>

<template>
  <div class="docket" data-docket>
    <div class="docket-bar">
      <div class="docket-tabs" role="group" aria-label="Filter the docket by bench">
        <button
          v-for="t in DOCKET_TABS"
          :key="t.id"
          type="button"
          class="dk-tab"
          :class="{ active: activeTab === t.id }"
          :aria-pressed="activeTab === t.id"
          :data-docket-tab="t.id"
          @click="setTab(t.id)"
        >
          {{ t.label }} <span class="dk-tab-n">{{ DOCKET_COUNT_BY_CAT[t.id] }}</span>
        </button>
      </div>
      <p class="docket-count mono" aria-live="polite" data-docket-count>
        Showing <b>{{ rows.length }}</b> of {{ DOCKET.length }} matters · {{ activeLabel }}
      </p>
    </div>

    <ul class="docket-list" role="list">
      <li
        v-for="d in rows"
        :key="d.id"
        class="docket-row"
        :class="{ open: openId === d.id }"
        :data-docket-row="d.id"
        :data-cat="d.category"
      >
        <button
          type="button"
          class="docket-head"
          :aria-expanded="openId === d.id"
          :aria-controls="`docket-detail-${d.id}`"
          :data-docket-toggle="d.id"
          @click="toggle(d)"
        >
          <span class="dk-no mono">{{ d.no }}</span>
          <span class="dk-title">{{ d.title }}</span>
          <span class="dk-bench">{{ benchShort(d.category) }}</span>
          <span class="dk-forum">{{ d.forum }}</span>
          <span class="dk-status" :data-status="d.status"><i aria-hidden="true"></i>{{ d.status }}</span>
          <span class="dk-next mono">{{ d.next }}</span>
          <span class="dk-chev" aria-hidden="true"></span>
        </button>

        <div
          v-show="openId === d.id"
          :id="`docket-detail-${d.id}`"
          class="docket-detail"
          data-docket-detail
        >
          <div class="dk-detail-grid">
            <div>
              <p class="dk-summary">{{ d.summary }}</p>
              <p class="dk-tags">
                <span v-for="tag in d.tags" :key="tag" class="chip-mini">{{ tag }}</span>
              </p>
            </div>
            <dl class="dk-facts">
              <div>
                <dt>Stage</dt>
                <dd>{{ d.stepLabel }} <span class="mono">({{ d.step }} / 4)</span></dd>
              </div>
              <div>
                <dt>Counsel</dt>
                <dd>{{ d.counsel }}</dd>
              </div>
              <div>
                <dt>Next listing</dt>
                <dd class="mono">{{ d.next }}</dd>
              </div>
            </dl>
          </div>
          <div class="dk-steps" aria-hidden="true">
            <span v-for="n in 4" :key="n" :class="{ on: n <= d.step }"></span>
          </div>
        </div>
      </li>
    </ul>

    <p class="docket-foot mono">
      Docket updated 18 Dec 2026 · hearings listed to Feb 2027 · all matters fictional
    </p>
  </div>
</template>
