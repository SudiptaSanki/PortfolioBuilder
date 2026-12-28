<script setup>
defineProps({
  done: { type: Boolean, default: false },
  reduced: { type: Boolean, default: false },
})
</script>

<template>
  <div class="intro-curtain" :class="{ 'is-done': done, 'is-reduced': reduced }" aria-hidden="true">
    <div class="intro-inner">
      <p class="intro-word">Maison Varel</p>
      <span class="intro-rule"><span class="intro-fill"></span></span>
    </div>
  </div>
</template>
