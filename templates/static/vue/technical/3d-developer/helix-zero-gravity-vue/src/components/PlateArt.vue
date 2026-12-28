<template>
  <canvas ref="cv" class="plate-art" aria-hidden="true"></canvas>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount, watch, nextTick } from 'vue'
import { paintPlateCanvas } from '../three/plateArt.js'

const props = defineProps({
  project: { type: Object, required: true },
})

const cv = ref(null)
let ro = null

function draw() {
  if (!cv.value) return
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  paintPlateCanvas(cv.value, props.project, dpr)
}

onMounted(() => {
  nextTick(draw)
  draw()
  if (cv.value && 'ResizeObserver' in window) {
    ro = new ResizeObserver(() => draw())
    ro.observe(cv.value)
  }
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => draw())
  }
})

watch(
  () => props.project.id,
  () => nextTick(draw),
)

onBeforeUnmount(() => {
  ro?.disconnect()
})
</script>

<style scoped>
.plate-art {
  display: block;
  width: 100%;
  height: 100%;
}
</style>
