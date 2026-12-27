<script setup>
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const { playPage } = useAudio()

function toTop() {
  playPage()
  window.scrollTo({ top: 0, behavior: 'smooth' })
}
</script>

<template>
  <footer class="site-foot" aria-label="Site footer">
    <div class="foot-top">
      <div class="foot-brand">
        <p class="foot-kicker"><span class="sq" aria-hidden="true"></span> Calderbridge University · Old Library Court</p>
        <p class="foot-logo">ALVAREZ <i>·</i> LIT</p>
        <p class="foot-line">
          Comparative Literature &amp; Philosophy. Reading how sentences hold a world together — and where they let it fall.
        </p>
      </div>
      <nav class="foot-nav" aria-label="Footer">
        <p class="foot-h">Folio</p>
        <a
          v-for="r in ROUTES"
          :key="r.id"
          :href="r.hash"
          class="foot-link"
          @click="playPage"
        >
          <span>{{ r.num }}</span>{{ r.label }}
        </a>
      </nav>
      <div class="foot-meta">
        <p class="foot-h">The desk</p>
        <p>Room 14, Old Library Court<br />Tue 14:00–16:30 · Thu 10:00–12:00</p>
        <p><a href="mailto:m.alvarez@calderbridge.example">m.alvarez@calderbridge.example</a></p>
        <button type="button" class="to-top" @click="toTop">Back to top <span aria-hidden="true">↑</span></button>
      </div>
    </div>
    <div class="foot-bot">
      <p>© 2026 Calderbridge University · Department of Comparative Literature &amp; Philosophy (fictional template)</p>
      <p class="foot-cred">Photography: Pexels, free licence · Typewriter cut-out: rembg · Vue 3 + Vite</p>
    </div>
  </footer>
</template>

<style scoped>
.site-foot {
  background: #0b0d12;
  border-top: 1px solid var(--line);
  color: var(--mist-3);
  padding: clamp(48px, 7vw, 88px) 0 26px;
}
.foot-top {
  max-width: 1320px;
  margin: 0 auto;
  padding: 0 clamp(18px, 3.2vw, 44px);
  display: grid;
  grid-template-columns: 1.5fr 0.8fr 1fr;
  gap: clamp(28px, 4vw, 64px);
}
.foot-kicker {
  margin: 0 0 18px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
  display: flex;
  align-items: center;
  gap: 10px;
}
.sq {
  width: 7px;
  height: 7px;
  background: var(--vermilion);
  display: inline-block;
}
.foot-logo {
  margin: 0 0 18px;
  font-family: var(--font-display);
  font-weight: 800;
  font-size: clamp(38px, 5vw, 64px);
  line-height: 0.95;
  letter-spacing: 0.02em;
  color: var(--mist);
}
.foot-logo i {
  font-style: normal;
  color: var(--vermilion);
}
.foot-line {
  margin: 0;
  max-width: 36ch;
  font-family: var(--font-serif);
  font-size: 18px;
  line-height: 1.5;
  color: var(--mist-3);
}
.foot-h {
  margin: 0 0 16px;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.16em;
  text-transform: uppercase;
  color: var(--muted);
}
.foot-nav {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}
.foot-link {
  display: inline-flex;
  align-items: baseline;
  gap: 10px;
  min-height: 40px;
  padding: 8px 0;
  color: var(--mist-2);
  text-decoration: none;
  font-family: var(--font-sans);
  font-size: 15px;
  transition: color 0.2s ease;
}
.foot-link span {
  font-family: var(--font-mono);
  font-size: 9px;
  color: var(--muted);
  letter-spacing: 0.08em;
}
.foot-link:hover {
  color: var(--vermilion-2);
}
.foot-meta p {
  margin: 0 0 12px;
  font-family: var(--font-sans);
  font-size: 14px;
  line-height: 1.6;
}
.foot-meta a {
  color: var(--mist-2);
  text-underline-offset: 3px;
  text-decoration-color: rgba(244, 245, 247, 0.35);
}
.foot-meta a:hover {
  color: var(--vermilion-2);
}
.to-top {
  margin-top: 8px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 0;
  background: none;
  border: 0;
  color: var(--mist);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.14em;
  text-transform: uppercase;
  cursor: pointer;
}
.to-top span {
  color: var(--vermilion);
}
.to-top:hover {
  color: var(--vermilion-2);
}
.foot-bot {
  max-width: 1320px;
  margin: clamp(36px, 5vw, 64px) auto 0;
  padding: 18px clamp(18px, 3.2vw, 44px) 0;
  border-top: 1px solid var(--line);
  display: flex;
  flex-wrap: wrap;
  gap: 8px 24px;
  justify-content: space-between;
}
.foot-bot p {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.05em;
  color: var(--muted);
  line-height: 1.7;
}
@media (max-width: 860px) {
  .foot-top {
    grid-template-columns: 1fr 1fr;
  }
  .foot-brand {
    grid-column: 1 / -1;
  }
}
@media (max-width: 560px) {
  .foot-top {
    grid-template-columns: 1fr;
    gap: 32px;
  }
}
</style>
