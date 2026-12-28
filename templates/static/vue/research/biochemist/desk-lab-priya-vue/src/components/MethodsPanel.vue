<script setup>
import { ref, computed, watch } from 'vue';
import { X } from 'lucide-vue-next';
import { METHODS, GRANTS, TEAM, PLATE, PLATE_GROUPS } from '../data/lab.js';

const emit = defineEmits(['close', 'well']);

const focusIndex = ref(null);
const pinned = ref(null);
const KEYS = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Enter', ' ', 'Escape'];

const COLORS = Object.fromEntries(PLATE_GROUPS.map((g) => [g.key, g.color]));
const SHORTS = Object.fromEntries(PLATE_GROUPS.map((g) => [g.key, g.short]));

function alphaFor(w) {
  // control wells hover near 1.0 → pale; treatment wells rise to 1.66 → full tint
  const t = Math.min(1, Math.max(0, (w.value - 0.92) / 0.7));
  return 0.22 + t * 0.68;
}
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a.toFixed(2)})`;
}
function cellStyle(w) {
  return { background: rgba(COLORS[w.group], alphaFor(w)) };
}

const activeWell = computed(() => (focusIndex.value === null ? null : PLATE.wells[focusIndex.value]));

function setFocus(i) {
  focusIndex.value = i;
}
function clearFocus() {
  focusIndex.value = pinned.value;
}
function onEnter(i) {
  setFocus(i);
}
function onClick(i) {
  if (pinned.value === i) {
    pinned.value = null;
  } else {
    pinned.value = i;
  }
  setFocus(i);
}
function onLeave() {
  if (pinned.value === null) focusIndex.value = null;
  else focusIndex.value = pinned.value;
}
function onKey(e) {
  if (!KEYS.includes(e.key)) return;
  e.preventDefault();
  if (e.key === 'Escape') {
    pinned.value = null;
    focusIndex.value = null;
    return;
  }
  let cur = focusIndex.value === null ? 0 : focusIndex.value;
  let r = Math.floor(cur / 12);
  let c = cur % 12;
  if (e.key === 'ArrowLeft') c = (c + 11) % 12;
  else if (e.key === 'ArrowRight') c = (c + 1) % 12;
  else if (e.key === 'ArrowUp') r = (r + 7) % 8;
  else if (e.key === 'ArrowDown') r = (r + 1) % 8;
  else if (e.key === 'Enter' || e.key === ' ') {
    onClick(cur);
    return;
  }
  setFocus(r * 12 + c);
}

watch(focusIndex, (v) => emit('well', v));
</script>

<template>
  <aside class="panel methods-panel" role="region" aria-label="Lab methods, grants and team" data-panel="methods">
    <button type="button" class="panel-close" aria-label="Close lab methods, grants and team" data-panel-close @click="emit('close')">
      <X :size="18" :stroke-width="2" aria-hidden="true" />
    </button>
    <header class="panel-head">
      <p class="panel-meta">Lab methods · grants · people</p>
      <h2 class="panel-title">Inside the lab</h2>
      <p class="panel-lede">How the work gets done, who pays for it and who does it — with the assay plate that is sitting on the bench right now.</p>
    </header>

    <div class="panel-scroll">
      <section class="m-block" aria-labelledby="m-methods">
        <h3 id="m-methods" class="m-label">methods</h3>
        <ul class="m-methods">
          <li v-for="m in METHODS" :key="m.name" class="m-method">
            <span class="m-method-name">{{ m.name }}</span>
            <p class="m-method-detail">{{ m.detail }}</p>
          </li>
        </ul>
      </section>

      <section class="m-block" aria-labelledby="m-plate">
        <h3 id="m-plate" class="m-label">live plate map</h3>
        <div class="plate-card" data-plate-card>
          <div class="plate-card-head">
            <div>
              <p class="plate-title">{{ PLATE.title }}</p>
              <p class="plate-desc">{{ PLATE.desc }}</p>
            </div>
          </div>

          <div
            class="plate-grid"
            role="grid"
            :aria-label="`96-well plate map, ${PLATE.title}. Arrow keys read a well, Enter pins it.`"
            tabindex="0"
            data-plate-grid
            @keydown="onKey"
            @mouseleave="onLeave"
          >
            <div class="plate-row plate-row--head" role="row">
              <span class="plate-corner" role="columnheader" aria-label="column" />
              <span v-for="c in PLATE.cols" :key="'c' + c" class="plate-col" role="columnheader">{{ c }}</span>
            </div>
            <div v-for="(r, ri) in PLATE.rows" :key="r" class="plate-row" role="row">
              <span class="plate-rowlab" role="rowheader">{{ r }}</span>
              <div
                v-for="c in PLATE.cols"
                :key="r + c"
                class="plate-cell"
                :class="{
                  'is-active': focusIndex === (ri * 12 + c - 1),
                  'is-pinned': pinned === (ri * 12 + c - 1),
                }"
                role="gridcell"
                :aria-label="`${r}${c}, ${SHORTS[PLATE.wells[ri * 12 + c - 1].group]}, ${PLATE.wells[ri * 12 + c - 1].value} times control mean`"
                :aria-selected="focusIndex === (ri * 12 + c - 1)"
                :style="cellStyle(PLATE.wells[ri * 12 + c - 1])"
                @mouseenter="onEnter(ri * 12 + c - 1)"
                @click="onClick(ri * 12 + c - 1)"
              />
            </div>
          </div>

          <p class="plate-readout" role="status" aria-live="polite" data-plate-readout>
            <template v-if="activeWell">
              <strong>{{ activeWell.id }}</strong>
              <span class="plate-readout-group">{{ activeWell.groupLabel }}</span>
              <span class="plate-readout-val">{{ activeWell.value.toFixed(2) }}× control mean</span>
            </template>
            <template v-else>Hover or focus the plate and use the arrow keys to read a well. Click or Enter pins one.</template>
          </p>

          <ul class="plate-legend" aria-label="Plate groups">
            <li v-for="g in PLATE_GROUPS" :key="g.key">
              <span class="plate-swatch" :style="{ background: g.color }" aria-hidden="true" />
              {{ g.short }}
            </li>
          </ul>
          <p class="plate-note">{{ PLATE.measure }}. Readings are illustrative, generated deterministically for this bench.</p>
        </div>
      </section>

      <section class="m-block" aria-labelledby="m-grants">
        <h3 id="m-grants" class="m-label">grants</h3>
        <ul class="m-grants">
          <li v-for="g in GRANTS" :key="g.name" class="m-grant">
            <div class="m-grant-top">
              <span class="m-grant-name">{{ g.name }}</span>
              <span class="m-chip" :class="{ 'is-done': g.status !== 'Active' }">{{ g.status }}</span>
            </div>
            <p class="m-grant-agency">{{ g.agency }} · {{ g.years }} · {{ g.amount }}</p>
            <p class="m-grant-note">{{ g.note }}</p>
          </li>
        </ul>
      </section>

      <section class="m-block" aria-labelledby="m-team">
        <h3 id="m-team" class="m-label">team</h3>
        <ul class="m-team">
          <li v-for="p in TEAM" :key="p.name" class="m-member">
            <span class="m-avatar" aria-hidden="true">{{ p.initials }}</span>
            <span class="m-member-main">
              <span class="m-member-name">{{ p.name }}</span>
              <span class="m-member-role">{{ p.role }}</span>
              <span class="m-member-focus">{{ p.focus }}</span>
            </span>
          </li>
        </ul>
      </section>
    </div>
  </aside>
</template>
