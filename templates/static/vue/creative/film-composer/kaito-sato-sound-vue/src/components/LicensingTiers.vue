<script setup>
import { ref, computed } from 'vue'
import { TIERS, ADDONS } from '../data/content.js'

const emit = defineEmits(['book'])

const selectedTierId = ref('commercial')
const selectedAddons = ref([])

const selectedTier = computed(
  () => TIERS.find((t) => t.id === selectedTierId.value) || TIERS[0]
)
const selectedAddonObjects = computed(() =>
  ADDONS.filter((a) => selectedAddons.value.includes(a.id))
)
const total = computed(
  () => selectedTier.value.price + selectedAddonObjects.value.reduce((sum, a) => sum + a.price, 0)
)

function selectTier(id) {
  selectedTierId.value = id
}

function toggleAddon(id) {
  const i = selectedAddons.value.indexOf(id)
  if (i >= 0) selectedAddons.value.splice(i, 1)
  else selectedAddons.value.push(id)
}

function openWithTier(t) {
  selectedTierId.value = t.id
  emit('book', { tierId: t.id, addons: [...selectedAddons.value] })
}

function openEstimate() {
  emit('book', { tierId: selectedTierId.value, addons: [...selectedAddons.value] })
}
</script>

<template>
  <section id="rates" class="tiers section" aria-labelledby="tiers-title">
    <div class="tiers__glow" aria-hidden="true"></div>
    <div class="container">
      <header class="section-head reveal">
        <div>
          <span class="eyebrow"><i class="eyebrow__no">04</i> LICENSING &amp; SCORING TIERS</span>
          <h2 id="tiers-title" class="section-title">Three ways to put sound <span class="grad">on the picture.</span></h2>
        </div>
        <div class="section-head__right">
          <p>
            Transparent starting points, not a rate card carved in stone. Pick a tier, add the
            pieces you need and watch the estimate update. Every brief gets a fixed quote first.
          </p>
        </div>
      </header>

      <div class="tier-grid">
        <article
          v-for="(t, i) in TIERS"
          :key="t.id"
          class="tier-card reveal"
          :class="['tier-card--' + t.accent, { 'is-selected': selectedTierId === t.id, 'tier-card--rec': t.recommended }]"
          :style="{ '--i': i }"
          :data-testid="'tier-' + t.id"
        >
          <div class="tier-card__top">
            <span class="tier-card__name">{{ t.name }}</span>
            <span v-if="t.recommended" class="tier-card__ribbon">Most booked</span>
            <span v-else class="tier-card__no">0{{ i + 1 }}</span>
          </div>

          <div class="tier-card__price">
            <span class="tier-card__from">{{ t.meta }}</span>
            <strong><span>$</span>{{ t.price.toLocaleString('en-US') }}</strong>
          </div>

          <p class="tier-card__blurb">{{ t.blurb }}</p>

          <dl class="tier-card__facts">
            <div><dt>Turnaround</dt><dd>{{ t.turnaround }}</dd></div>
            <div><dt>Best for</dt><dd>{{ t.ideal }}</dd></div>
          </dl>

          <ul class="tier-card__features">
            <li v-for="f in t.features" :key="f">
              <svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
              {{ f }}
            </li>
          </ul>

          <button
            type="button"
            class="tier-card__cta"
            :class="t.recommended ? 'btn btn--cyan' : 'btn btn--ghost'"
            :aria-pressed="selectedTierId === t.id"
            :data-testid="'tier-cta-' + t.id"
            @click="openWithTier(t)"
          >
            Start {{ t.name }} brief
            <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
          </button>

          <button
            type="button"
            class="tier-card__select"
            :aria-pressed="selectedTierId === t.id"
            :data-testid="'tier-select-' + t.id"
            @click="selectTier(t.id)"
          >
            <span class="radio" :class="{ 'is-on': selectedTierId === t.id }" aria-hidden="true"></span>
            {{ selectedTierId === t.id ? 'In your estimate' : 'Include in estimate' }}
          </button>
        </article>
      </div>

      <div class="scope-panel reveal" data-testid="scope-panel">
        <div class="scope-panel__left">
          <span class="eyebrow">SCOPE ADD-ONS</span>
          <h3 class="scope-panel__title">Tune the brief.</h3>
          <p class="scope-panel__copy">
            Optional extras for any tier. Tick what you need — the estimate updates live.
          </p>

          <div class="addon-grid">
            <label
              v-for="a in ADDONS"
              :key="a.id"
              class="addon"
              :class="{ 'is-on': selectedAddons.includes(a.id) }"
            >
              <input
                type="checkbox"
                :checked="selectedAddons.includes(a.id)"
                :data-testid="'addon-' + a.id"
                @change="toggleAddon(a.id)"
              />
              <span class="addon__box" aria-hidden="true">
                <svg viewBox="0 0 16 16"><path d="M3 8.5l3.2 3.2L13 4.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" /></svg>
              </span>
              <span class="addon__text">
                <strong>{{ a.label }}</strong>
                <small>{{ a.note }}</small>
              </span>
              <span class="addon__price">+${{ a.price.toLocaleString('en-US') }}</span>
            </label>
          </div>
        </div>

        <div class="scope-panel__right">
          <div class="estimate" data-testid="estimate">
            <span class="estimate__k">ESTIMATED FROM</span>
            <strong class="estimate__total" data-testid="estimate-total">${{ total.toLocaleString('en-US') }}</strong>
            <span class="estimate__detail">
              USD · {{ selectedTier?.name }} tier<template v-if="selectedAddons.length"> + {{ selectedAddons.length }} add-on{{ selectedAddons.length > 1 ? 's' : '' }}</template>
            </span>
            <ul class="estimate__lines">
              <li><span>{{ selectedTier?.name }}</span><b>${{ selectedTier?.price.toLocaleString('en-US') }}</b></li>
              <li v-for="a in selectedAddonObjects" :key="a.id">
                <span>{{ a.label }}</span><b>+${{ a.price.toLocaleString('en-US') }}</b>
              </li>
            </ul>
            <button type="button" class="btn btn--cyan estimate__cta" data-testid="estimate-book" @click="openEstimate">
              Open a booking brief
              <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h11M11 5l5 5-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" /></svg>
            </button>
            <p class="estimate__fine">
              Illustrative pricing for this template. Final quote follows a 20-minute call and a read of the brief.
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
