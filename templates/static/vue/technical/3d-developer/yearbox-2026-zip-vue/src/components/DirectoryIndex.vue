<script setup>
import { ref, computed } from 'vue'
import { ArrowUpRight } from 'lucide-vue-next'
import { releases, CATEGORIES, categoryClass } from '../data/releases'

const emit = defineEmits(['open', 'sound'])

const active = ref('All')
const filters = ['All', ...CATEGORIES]

const counts = computed(() => {
  const c = { All: releases.length }
  for (const cat of CATEGORIES) c[cat] = releases.filter((r) => r.category === cat).length
  return c
})

const filtered = computed(() => (active.value === 'All' ? releases : releases.filter((r) => r.category === active.value)))

function setFilter(f) {
  if (active.value === f) return
  active.value = f
  emit('sound', 'click')
}

function open(r) {
  emit('open', r.n - 1)
}
</script>

<template>
  <section id="index" class="index section">
    <div class="wrap">
      <header class="index__head" v-reveal>
        <div class="index__lead">
          <h2 class="section__h2">Every release, in order.</h2>
          <p class="section__lede">Twelve files from 2026.zip. Filter by kind, or open any row for the full case study.</p>
        </div>
        <div class="chips" role="group" aria-label="Filter releases by category">
          <button
            v-for="f in filters"
            :key="f"
            type="button"
            class="chip"
            :class="{ 'is-on': active === f }"
            :aria-pressed="active === f"
            :data-filter="f"
            @click="setFilter(f)"
          >
            <span>{{ f }}</span>
            <i>{{ counts[f] }}</i>
          </button>
        </div>
      </header>

      <p class="index__count" role="status" aria-live="polite">
        Showing {{ filtered.length }} of {{ releases.length }} releases<span v-if="active !== 'All'"> in {{ active }}</span>
      </p>

      <ul :key="active" class="rows">
        <li v-for="(r, i) in filtered" :key="r.id" class="row" :style="{ animationDelay: i * 26 + 'ms' }">
          <button
            type="button"
            class="row__btn"
            :class="categoryClass(r.category)"
            :data-release="r.n"
            :aria-label="`Open case study — ${r.title}, ${r.month} 2026, ${r.category}`"
            @click="open(r)"
          >
            <span class="row__n" aria-hidden="true">{{ String(r.n).padStart(2, '0') }}</span>
            <span class="row__main">
              <span class="row__title">{{ r.title }}</span>
              <span class="row__client">{{ r.client }}</span>
            </span>
            <span class="row__meta">
              <span class="row__month" aria-hidden="true">{{ r.monthShort }}</span>
              <span class="row__cat"><i aria-hidden="true"></i>{{ r.category }}</span>
              <span class="row__pal" aria-hidden="true">
                <i v-for="c in r.palette.slice(0, 3)" :key="c.n" :style="{ background: c.c }"></i>
              </span>
            </span>
            <ArrowUpRight class="row__icon" :size="19" :stroke-width="1.8" aria-hidden="true" />
          </button>
        </li>
      </ul>
    </div>
  </section>
</template>
