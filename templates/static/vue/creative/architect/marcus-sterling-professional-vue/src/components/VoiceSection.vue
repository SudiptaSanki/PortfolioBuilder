<script setup>
import { IMAGES, SPEAKING, PUBLICATIONS, ENDORSEMENTS } from '../data/practice.js'
import SplitText from './SplitText.vue'
</script>

<template>
  <section id="speaking" class="section theme-dark voice" data-zone="dark" aria-labelledby="voice-title">
    <div class="shell">
      <header class="sec-head">
        <div class="reveal">
          <p class="kicker"><span class="kicker__num">04</span> Speaking, publications &amp; client endorsements</p>
          <SplitText id="voice-title" class="sec-title" :parts="[{ t: 'Written down. ' }, { t: 'Said out loud.', em: true }]" />
        </div>
        <p class="sec-lede reveal">
          The same arguments I sign in reports get tested in public — on stage, in journals and in rooms where the
          other side disagrees.
        </p>
      </header>

      <div class="voice__grid">
        <div class="voice__main">
          <!-- 4.1 Speaking -->
          <section class="voice__block reveal" aria-labelledby="speak-title">
            <div class="voice__block-head">
              <h3 id="speak-title" class="voice__h3"><span class="mono">4.1</span> Speaking</h3>
              <p class="voice__meta mono">Keynotes · panels · guest lectures</p>
            </div>
            <div class="voice__row">
              <ul class="voice__talks">
                <li v-for="s in SPEAKING" :key="s.title" class="voice__talk">
                  <span class="voice__year mono">{{ s.year }}</span>
                  <div class="voice__talk-main">
                    <h4>{{ s.title }}</h4>
                    <p class="voice__occasion">{{ s.occasion }} · {{ s.place }}</p>
                    <p class="voice__detail">{{ s.detail }}</p>
                  </div>
                </li>
              </ul>
              <figure class="voice__plate curtain">
                <img
                  :src="IMAGES.spTalk"
                  width="1100"
                  height="733"
                  alt="A speaker on stage in front of a projection screen at a conference"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption class="mono">
                  <span>Plate 04</span> Keynote, Tall Buildings Summit · London · Pexels 29708277
                </figcaption>
              </figure>
            </div>
          </section>

          <!-- 4.2 Publications -->
          <section class="voice__block reveal" aria-labelledby="pub-title">
            <div class="voice__block-head">
              <h3 id="pub-title" class="voice__h3"><span class="mono">4.2</span> Publications</h3>
              <p class="voice__meta mono">Peer-reviewed · selected</p>
            </div>
            <div class="voice__row voice__row--flip">
              <figure class="voice__plate curtain curtain--r">
                <img
                  :src="IMAGES.mdBlueprint"
                  width="1000"
                  height="666"
                  alt="Architectural drawings, sketchbook and drafting tools on a desk"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption class="mono">
                  <span>Fig. 04</span> Working drawings, MS-02 · Pexels 6615235
                </figcaption>
              </figure>
              <ol class="voice__pubs">
                <li v-for="p in PUBLICATIONS" :key="p.num" class="voice__pub">
                  <span class="voice__pub-num mono">{{ p.num }} / {{ p.year }}</span>
                  <div>
                    <h4>{{ p.title }}</h4>
                    <p class="voice__authors">{{ p.authors }}</p>
                    <p class="voice__journal mono">{{ p.journal }}</p>
                    <p class="voice__note">{{ p.note }}</p>
                  </div>
                </li>
              </ol>
            </div>
          </section>
        </div>

        <!-- 4.3 Client endorsements -->
        <aside class="voice__side reveal" aria-labelledby="endorse-title">
          <div class="voice__block-head">
            <h3 id="endorse-title" class="voice__h3"><span class="mono">4.3</span> Client endorsements</h3>
            <p class="voice__meta mono">On the record</p>
          </div>
          <ul class="voice__quotes">
            <li v-for="(e, i) in ENDORSEMENTS" :key="e.name" class="voice__quote">
              <span class="voice__qmark mono" aria-hidden="true">0{{ i + 1 }} —</span>
              <blockquote>“{{ e.quote }}”</blockquote>
              <footer>
                <strong>{{ e.name }}</strong>
                <span class="voice__role">{{ e.role }}</span>
                <span class="voice__commission mono">{{ e.commission }}</span>
              </footer>
            </li>
          </ul>
        </aside>
      </div>
    </div>
  </section>
</template>
