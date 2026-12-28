<script setup>
import { ref } from 'vue';
import DeskApp from './components/DeskApp.vue';
import FallbackPortfolio from './components/FallbackPortfolio.vue';

const failed = ref(false);
</script>

<template>
  <FallbackPortfolio v-if="failed" />
  <DeskApp v-else @fail="failed = true" />
</template>
