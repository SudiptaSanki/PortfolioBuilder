<script setup>
import { IMAGES, CREDENTIALS, JURISDICTIONS, STANDING, BOARDS } from '../data/practice.js'
import SplitText from './SplitText.vue'
</script>

<template>
  <section id="credentials" class="section section--light theme-light cred" data-zone="light" aria-labelledby="cred-title">
    <div class="shell">
      <header class="sec-head">
        <div class="reveal">
          <p class="kicker"><span class="kicker__num">01</span> Credentials, licences &amp; board memberships</p>
          <SplitText
            id="cred-title"
            class="sec-title"
            :parts="[{ t: 'Chartered to sign. ' }, { t: 'Answerable to the board.', em: true }]"
          />
        </div>
        <div class="cred__head-right reveal">
          <p class="sec-lede">
            Four live registrations across three jurisdictions, £10m of professional indemnity, and a standing rule
            that every instruction opens with a written conflict check.
          </p>
          <div class="cred__stamp" aria-label="Chartered Engineer, Fellow of the Institution of Structural Engineers, registration 2008147, verified 2026">
            <span class="cred__stamp-top mono">Chartered Engineer</span>
            <strong>CEng · FIStructE</strong>
            <span class="cred__stamp-bottom mono">Reg. 2008147 · Verified 2026</span>
          </div>
        </div>
      </header>

      <div class="cred__grid">
        <!-- registrations list -->
        <div class="cred__register reveal">
          <h3 class="cred__label mono">Registrations &amp; charters</h3>
          <ul class="cred__list">
            <li v-for="c in CREDENTIALS" :key="c.code" class="cred__row">
              <span class="cred__code">{{ c.code }}</span>
              <div class="cred__row-main">
                <h4>{{ c.title }}</h4>
                <p class="cred__issuer">{{ c.issuer }}</p>
                <p class="cred__reg mono">{{ c.reg }}</p>
              </div>
              <span class="cred__status mono"><i aria-hidden="true"></i>{{ c.status }}</span>
            </li>
          </ul>
        </div>

        <!-- side: figure, jurisdictions, standing -->
        <aside class="cred__side reveal">
          <figure class="cred__figure curtain">
            <img
              :src="IMAGES.mdModel"
              width="1000"
              height="667"
              alt="White scale model of a classical building on a drawing desk"
              loading="lazy"
              decoding="async"
            />
            <figcaption class="mono">
              <span>Fig. 01</span> Northgate Terraces study model · 1:50 · Pexels 6615070
            </figcaption>
          </figure>

          <div class="cred__block">
            <h3 class="cred__label mono">Admitted jurisdictions</h3>
            <ul class="cred__jurs">
              <li v-for="j in JURISDICTIONS" :key="j.place">
                <strong>{{ j.place }}</strong>
                <span>{{ j.detail }}</span>
              </li>
            </ul>
          </div>

          <div class="cred__block">
            <h3 class="cred__label mono">Insurance &amp; peer-review standing</h3>
            <dl class="cred__standing">
              <div v-for="s in STANDING" :key="s.label" class="cred__standing-row">
                <dt>{{ s.label }}</dt>
                <dd>{{ s.value }}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>

      <!-- boards & panels -->
      <div class="cred__boards reveal">
        <h3 class="cred__label mono">Boards &amp; advisory panels</h3>
        <ul class="cred__board-list">
          <li v-for="b in BOARDS" :key="b.title">
            <span class="cred__board-years mono">{{ b.years }}</span>
            <strong>{{ b.title }}</strong>
            <span class="cred__board-org">{{ b.org }}</span>
          </li>
        </ul>
      </div>
    </div>
  </section>
</template>
