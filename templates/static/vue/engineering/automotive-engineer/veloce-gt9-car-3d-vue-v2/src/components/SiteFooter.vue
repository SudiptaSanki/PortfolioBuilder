<script setup>
defineEmits(['top'])
</script>

<template>
  <footer class="footer">
    <div class="wrap footer__inner">
      <div class="footer__brand">
        <p class="footer__mark">Veloce <span>GT-9</span></p>
        <p class="footer__line">
          An electric grand tourer imagined in Modena. Veloce Automobili is a fictional marque — every specification,
          price and address on this page is demo content.
        </p>
      </div>
      <nav class="footer__nav" aria-label="Footer">
        <a href="#configure">Configure</a>
        <a href="#specs">Specs</a>
        <a href="#range">Range</a>
        <a href="#journal">Journal</a>
        <a href="#test-drive">Test Drive</a>
        <button type="button" class="linklike linklike--btn" @click="$emit('top')">Back to top</button>
      </nav>
      <p class="footer__copy">© 2026 Veloce Automobili · Template #176 · v2 owner profile · Vue 3.5 · Vite · Three.js r170</p>
    </div>
  </footer>
</template>
