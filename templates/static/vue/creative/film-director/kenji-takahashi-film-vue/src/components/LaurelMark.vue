<script setup>
defineProps({
  size: { type: Number, default: 16 },
})
</script>

<template>
  <svg
    class="laurel"
    :width="size"
    :height="Math.round(size * 0.75)"
    viewBox="0 0 32 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.1"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
  >
    <g vector-effect="non-scaling-stroke">
      <path d="M15.2 21.6c-4.7-.2-8.5-3.2-9.4-8-.4-2.2.1-4 .9-5.6" />
      <path d="M6.4 12.4c1.5-.1 2.6-.8 3.3-2.2M5.6 8.7c1.4-.5 2.2-1.5 2.5-2.9M7.6 5.4c1.1-.7 1.7-1.8 1.7-3.1M9.9 16.5c1.2-.6 2-1.6 2.3-3M11.4 19.7c1.3-.4 2.2-1.2 2.7-2.5" />
      <path d="M16.8 21.6c4.7-.2 8.5-3.2 9.4-8 .4-2.2-.1-4-.9-5.6" />
      <path d="M25.6 12.4c-1.5-.1-2.6-.8-3.3-2.2M26.4 8.7c-1.4-.5-2.2-1.5-2.5-2.9M24.4 5.4c-1.1-.7-1.7-1.8-1.7-3.1M22.1 16.5c-1.2-.6-2-1.6-2.3-3M20.6 19.7c-1.3-.4-2.2-1.2-2.7-2.5" />
    </g>
  </svg>
</template>
