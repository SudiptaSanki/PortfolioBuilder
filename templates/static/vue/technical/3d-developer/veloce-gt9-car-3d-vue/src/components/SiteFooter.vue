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
        <a href="#design">The car</a>
        <a href="#finishes">Finishes</a>
        <a href="#effects">Rendering</a>
        <a href="#inquiry">Inquire</a>
        <button type="button" class="linklike" @click="$emit('top')">Back to top</button>
      </nav>
      <p class="footer__copy">© 2026 Veloce Automobili · Template #176 · Vue 3.5 · Vite · Three.js r170</p>
    </div>
  </footer>
</template>
