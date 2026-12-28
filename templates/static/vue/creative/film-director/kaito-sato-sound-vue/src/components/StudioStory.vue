<script setup>
import { ref, computed } from 'vue'
import { TIMELINE, GEAR, GEAR_CATS } from '../data/content.js'

const CAT_LABELS = {
  modular: 'Modular',
  synths: 'Synths & Keys',
  tape: 'Tape & Outboard',
  mics: 'Mics & Monitors',
  software: 'Software',
}

const gearCat = ref('all')
const activeGearId = ref(GEAR[0].id)

const taggedGear = GEAR.map((g) => ({ ...g, catLabel: CAT_LABELS[g.cat] || g.cat }))
const filteredGear = computed(() =>
  gearCat.value === 'all' ? taggedGear : taggedGear.filter((g) => g.cat === gearCat.value)
)
const activeGear = computed(
  () => filteredGear.value.find((g) => g.id === activeGearId.value) || filteredGear.value[0] || taggedGear[0]
)

function countGear(id) {
  return id === 'all' ? taggedGear.length : taggedGear.filter((g) => g.cat === id).length
}

function setCat(id) {
  gearCat.value = id
  const list = id === 'all' ? taggedGear : taggedGear.filter((g) => g.cat === id)
  if (list.length && !list.some((g) => g.id === activeGearId.value)) {
    activeGearId.value = list[0].id
  }
}
</script>

<template>
  <section id="studio" class="studio section" aria-labelledby="studio-title">
    <div class="container">
      <header class="section-head reveal">
        <div>
          <span class="eyebrow"><i class="eyebrow__no">05</i> STUDIO STORY &amp; GEAR</span>
          <h2 id="studio-title" class="section-title">Built from the <span class="grad">noise floor up.</span></h2>
        </div>
        <div class="section-head__right">
          <p>
            One room, a rack of analogue gear and a rule that keeps the work honest: four stems,
            arranged like a band, finished like a film.
          </p>
        </div>
      </header>

      <div class="studio__story">
        <blockquote class="studio__quote reveal">
          <span class="studio__quote-mark" aria-hidden="true">“</span>
          <p>If a cue doesn't hold with four stems, more stems won't save it.</p>
          <cite>— Kaito Sato, studio rule no. 3</cite>
        </blockquote>

        <div class="studio__prose reveal" style="--i: 1">
          <p class="studio__lead">
            Kaito Sato started at sixteen, fixing a neighbour's reel-to-reel in a Shimokitazawa
            basement. The repair took a weekend. The test recording took a year.
          </p>
          <p>
            Six years of night shifts at a Tokyo post house came next — conforming reels, cutting
            foley, watching how a small room can carry a whole scene. In 2019 he opened an
            independent 42 m² studio with an 18U modular rack, a quarter-inch tape machine and a
            borrowed upright piano. Today he splits the year between Tokyo and Berlin, scoring
            features, campaigns and interactive worlds, and still prints every mix through tape
            before delivery.
          </p>
          <p>
            The method is deliberately narrow: drums, sub bass, analog synth and tape texture.
            Everything else — strings, brass, a live player — is a guest in that arrangement,
            never a substitute for it.
          </p>

          <dl class="studio__facts">
            <div><dt>Based</dt><dd>Tokyo / Berlin</dd></div>
            <div><dt>Room</dt><dd>42 m² · 4.2 m ceiling</dd></div>
            <div><dt>Independent</dt><dd>Since 2019</dd></div>
            <div><dt>Modular</dt><dd>18U · 312 HP</dd></div>
          </dl>
        </div>
      </div>

      <ol class="timeline reveal" aria-label="Career timeline">
        <li v-for="t in TIMELINE" :key="t.year" class="timeline__item">
          <span class="timeline__year">{{ t.year }}</span>
          <span class="timeline__dot" aria-hidden="true"></span>
          <h3>{{ t.title }}</h3>
          <p>{{ t.text }}</p>
        </li>
      </ol>

      <div class="signal-chain reveal" aria-hidden="true">
        <span v-for="(s, i) in ['FIELD REC', 'MODULAR', 'TAPE', 'CONSOLE', 'MASTER']" :key="s" class="signal-chain__node">
          <i></i>{{ s }}<b>0{{ i + 1 }}</b>
        </span>
      </div>

      <section class="gear reveal" aria-labelledby="gear-title" style="--i: 1">
        <div class="gear__head">
          <div>
            <span class="eyebrow">THE RACK · GEAR &amp; INSTRUMENTS</span>
            <h3 id="gear-title" class="gear__title">Twenty tools that earn their bench space.</h3>
          </div>
          <div class="gear__filters" role="group" aria-label="Filter gear by category">
            <button
              v-for="c in GEAR_CATS"
              :key="c.id"
              type="button"
              class="chip"
              :class="{ 'is-active': gearCat === c.id }"
              :aria-pressed="gearCat === c.id"
              :data-testid="'gear-cat-' + c.id"
              @click="setCat(c.id)"
            >
              {{ c.label }} <span class="chip__count">{{ countGear(c.id) }}</span>
            </button>
          </div>
        </div>

        <div class="gear__detail" data-testid="gear-detail" aria-live="polite">
          <div class="gear__detail-top">
            <span class="gear__detail-cat">{{ activeGear.catLabel }}</span>
            <strong data-testid="gear-detail-name">{{ activeGear.name }}</strong>
            <span class="gear__detail-role">{{ activeGear.role }}</span>
          </div>
          <p>{{ activeGear.detail }}</p>
        </div>

        <div class="gear-grid" data-testid="gear-grid">
          <button
            v-for="g in filteredGear"
            :key="g.id"
            type="button"
            class="gear-item"
            :class="{ 'is-active': activeGearId === g.id }"
            :aria-pressed="activeGearId === g.id"
            :data-testid="'gear-' + g.id"
            @click="activeGearId = g.id"
            @mouseenter="activeGearId = g.id"
          >
            <span class="gear-item__cat">{{ g.catLabel }}</span>
            <strong class="gear-item__name">{{ g.name }}</strong>
            <span class="gear-item__spec">{{ g.spec }}</span>
            <span class="gear-item__role">{{ g.role }}</span>
          </button>
        </div>

        <p class="gear__count" data-testid="gear-count">Showing {{ filteredGear.length }} of {{ GEAR.length }} tools</p>
      </section>
    </div>
  </section>
</template>
