<script setup>
defineEmits(['top'])
</script>

<template>
  <footer class="footer">
    <div class="wrap footer__inner">
      <div class="footer__brand">
        <p class="footer__mark">Bellini <em>Brass</em></p>
        <p class="footer__line">
          Dual-boiler espresso machines, Milano. Bellini Brass is a fictional workshop — every specification, price and
          reference on this page is demo content.
        </p>
      </div>
      <nav class="footer__nav" aria-label="Footer">
        <a href="#configure">Configure</a>
        <a href="#cutaway">Cutaway</a>
        <a href="#specs">Specs</a>
        <a href="#journal">Journal</a>
        <a href="#dealer">Dealer</a>
        <button type="button" class="linklike linklike--btn" @click="$emit('top')">Back to top</button>
      </nav>
      <p class="footer__copy">© 2026 Bellini Brass · Template #181 · Vue 3.5 · Vite 5.4 · Three.js r170</p>
    </div>
  </footer>
</template>
