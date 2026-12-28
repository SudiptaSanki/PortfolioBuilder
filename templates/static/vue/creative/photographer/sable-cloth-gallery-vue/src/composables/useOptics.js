import { ref } from 'vue'

// Two studio "optics" that work across the barrel wall and the edition cards:
//   rgb      — RGB channel split: duplicates of each print are tinted red and
//              cyan through inline SVG feColorMatrix filters and offset.
//   halftone — Halftone hover: a dot lattice and desaturated contrast pass
//              appear over a print on hover or keyboard focus.
// State lives at module scope so the toolbar on the Gallery page and the one on
// the Editions page stay in sync, and the attributes land on <html> for CSS.
// The attributes are written imperatively in the toggle functions (no watcher),
// so they keep working after client-side route changes replace the toolbar
// component that first called useOptics().
const rgb = ref(false)
const halftone = ref(false)
let bound = false

function applyAttrs() {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  root.dataset.rgb = rgb.value ? 'on' : 'off'
  root.dataset.halftone = halftone.value ? 'on' : 'off'
}

function bind() {
  if (bound || typeof document === 'undefined') return
  bound = true
  applyAttrs()
}

export function setOptics(rgbOn, halftoneOn) {
  bind()
  rgb.value = !!rgbOn
  halftone.value = !!halftoneOn
  applyAttrs()
}

export function useOptics() {
  bind()
  return {
    rgb,
    halftone,
    toggleRgb: () => {
      rgb.value = !rgb.value
      applyAttrs()
    },
    toggleHalftone: () => {
      halftone.value = !halftone.value
      applyAttrs()
    },
  }
}
