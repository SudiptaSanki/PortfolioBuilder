<script setup>
import { CRAFT_STEPS, MATERIALS } from '../data/catalog.js'
</script>

<template>
  <section id="craft" class="section section--rule craft" aria-labelledby="craft-title">
    <div class="wrap">
      <header class="section-head reveal">
        <h2 id="craft-title" class="section-title">Made slowly,<br /><em>on purpose.</em></h2>
        <p class="section-lede">
          A KuroKey passes through three rooms before it is boxed: the casting bench, the mill and the assembly desk. Two people sign every board, and both of them type on it first.
        </p>
      </header>

      <div class="craft-steps">
        <!-- 1 · Glass casting -->
        <article class="craft-step reveal">
          <div class="craft-step__art">
            <svg viewBox="0 0 360 210" role="img" aria-label="Cross-section drawing of a graphite mould filling with cast glass">
              <defs>
                <linearGradient id="cast-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.55" />
                  <stop offset="100%" stop-color="#38bdf8" stop-opacity="0.12" />
                </linearGradient>
              </defs>
              <line x1="30" y1="180" x2="300" y2="180" class="dg-line dg-dim" />
              <!-- pour stream -->
              <rect x="144" y="10" width="16" height="46" rx="8" fill="rgba(56,189,248,0.22)" class="dg-accent-line" />
              <!-- mould outer -->
              <rect x="56" y="70" width="196" height="96" rx="12" fill="rgba(31,36,48,0.65)" class="dg-line" />
              <!-- cavity -->
              <rect x="76" y="70" width="156" height="58" rx="4" fill="url(#cast-grad)" stroke="rgba(56,189,248,0.55)" stroke-width="1.4" />
              <!-- surface glint -->
              <line x1="88" y1="82" x2="130" y2="82" stroke="rgba(241,243,247,0.55)" stroke-width="1.4" stroke-linecap="round" />
              <line x1="138" y1="82" x2="156" y2="82" stroke="rgba(241,243,247,0.28)" stroke-width="1.4" stroke-linecap="round" />
              <text x="154" y="106" text-anchor="middle" class="dg-label">molten borosilicate</text>
              <text x="154" y="192" text-anchor="middle" class="dg-label">graphite mould</text>
              <!-- anneal hours ticks -->
              <g class="dg-dim">
                <line x1="274" y1="70" x2="274" y2="166" />
                <line x1="268" y1="70" x2="280" y2="70" />
                <line x1="268" y1="166" x2="280" y2="166" />
              </g>
              <text x="284" y="122" class="dg-label">anneal 6 h</text>
            </svg>
          </div>
          <div class="craft-step__copy">
            <h3>{{ CRAFT_STEPS[0].title }}</h3>
            <p class="craft-step__lede">{{ CRAFT_STEPS[0].lede }}</p>
            <p class="craft-step__body">{{ CRAFT_STEPS[0].body }}</p>
            <p class="craft-step__note">{{ CRAFT_STEPS[0].note }}</p>
          </div>
        </article>

        <!-- 2 · CNC chamfering -->
        <article class="craft-step reveal">
          <div class="craft-step__art">
            <svg viewBox="0 0 360 210" role="img" aria-label="Drawing of a milling tool cutting a 45 degree chamfer on an aluminum billet">
              <!-- tool -->
              <rect x="96" y="8" width="30" height="62" rx="5" fill="rgba(148,154,168,0.16)" class="dg-line" />
              <line x1="103" y1="46" x2="103" y2="70" class="dg-line dg-dim" />
              <line x1="111" y1="46" x2="111" y2="70" class="dg-line dg-dim" />
              <line x1="119" y1="46" x2="119" y2="70" class="dg-line dg-dim" />
              <!-- drill path arrow -->
              <line x1="111" y1="74" x2="111" y2="96" class="dg-accent-line" stroke-dasharray="3 4" />
              <!-- billet with chamfered top-left corner -->
              <path d="M 56 104 L 84 76 L 300 76 L 300 170 L 56 170 Z" fill="rgba(31,36,48,0.65)" class="dg-line" />
              <!-- chamfer highlight -->
              <line x1="56" y1="104" x2="84" y2="76" class="dg-accent-strong" />
              <!-- angle arc -->
              <path d="M 56 86 A 18 18 0 0 1 68 76" fill="none" class="dg-dim dg-line" />
              <text x="64" y="70" text-anchor="end" class="dg-label">45°</text>
              <!-- dimension line -->
              <line x1="320" y1="76" x2="320" y2="170" class="dg-line dg-dim" />
              <line x1="314" y1="76" x2="326" y2="76" class="dg-line dg-dim" />
              <line x1="314" y1="170" x2="326" y2="170" class="dg-line dg-dim" />
              <text x="146" y="132" class="dg-label">6063-T5 billet</text>
              <text x="146" y="152" class="dg-label dg-label--dim">2.4 kg in → 0.68 kg out</text>
            </svg>
          </div>
          <div class="craft-step__copy">
            <h3>{{ CRAFT_STEPS[1].title }}</h3>
            <p class="craft-step__lede">{{ CRAFT_STEPS[1].lede }}</p>
            <p class="craft-step__body">{{ CRAFT_STEPS[1].body }}</p>
            <p class="craft-step__note">{{ CRAFT_STEPS[1].note }}</p>
          </div>
        </article>

        <!-- 3 · Gasket mount -->
        <article class="craft-step reveal">
          <div class="craft-step__art">
            <svg viewBox="0 0 360 210" role="img" aria-label="Cross-section drawing of a gasket-mounted plate floating between two silicone gaskets inside the case">
              <!-- glass cap -->
              <rect x="150" y="8" width="52" height="24" rx="6" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.55)" stroke-width="1.4" />
              <!-- top case -->
              <rect x="44" y="40" width="264" height="26" rx="8" fill="rgba(31,36,48,0.85)" class="dg-line" />
              <!-- stem -->
              <rect x="168" y="66" width="16" height="22" rx="3" fill="rgba(148,154,168,0.25)" class="dg-line" />
              <!-- gaskets -->
              <rect x="86" y="78" width="28" height="13" rx="5" fill="rgba(56,189,248,0.4)" />
              <rect x="238" y="78" width="28" height="13" rx="5" fill="rgba(56,189,248,0.4)" />
              <rect x="86" y="101" width="28" height="13" rx="5" fill="rgba(56,189,248,0.4)" />
              <rect x="238" y="101" width="28" height="13" rx="5" fill="rgba(56,189,248,0.4)" />
              <!-- plate -->
              <rect x="70" y="91" width="208" height="10" rx="3" fill="rgba(56,189,248,0.22)" stroke="rgba(56,189,248,0.85)" stroke-width="1.4" />
              <!-- bottom case -->
              <rect x="44" y="128" width="264" height="30" rx="8" fill="rgba(31,36,48,0.85)" class="dg-line" />
              <!-- compression dimension -->
              <line x1="286" y1="78" x2="286" y2="114" class="dg-line dg-dim" />
              <line x1="280" y1="78" x2="292" y2="78" class="dg-line dg-dim" />
              <line x1="280" y1="114" x2="292" y2="114" class="dg-line dg-dim" />
              <text x="300" y="92" class="dg-label">0.6 mm</text>
              <text x="300" y="108" class="dg-label dg-label--dim">squash</text>
              <text x="60" y="60" class="dg-label dg-label--dim">top case</text>
              <text x="60" y="150" class="dg-label dg-label--dim">bottom case</text>
              <text x="176" y="182" text-anchor="middle" class="dg-label">plate floats · nothing rigid touches it</text>
            </svg>
          </div>
          <div class="craft-step__copy">
            <h3>{{ CRAFT_STEPS[2].title }}</h3>
            <p class="craft-step__lede">{{ CRAFT_STEPS[2].lede }}</p>
            <p class="craft-step__body">{{ CRAFT_STEPS[2].body }}</p>
            <p class="craft-step__note">{{ CRAFT_STEPS[2].note }}</p>
          </div>
        </article>
      </div>

      <div class="craft-materials reveal">
        <div class="craft-materials__head">
          <h3 class="craft-materials__title">Bill of materials</h3>
          <p class="craft-materials__note">
            We build in runs of forty and ship in three to five weeks. Every board is lubed, photographed and typed on for ten minutes before it is boxed; if anything rattles, it goes back to the bench.
          </p>
        </div>
        <dl class="craft-materials__list">
          <div v-for="[term, detail] in MATERIALS" :key="term" class="craft-materials__row">
            <dt>{{ term }}</dt>
            <dd>{{ detail }}</dd>
          </div>
        </dl>
      </div>
    </div>
  </section>
</template>
