import { createApp } from 'vue'
import App from './App.vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/dock.css'
import './styles/hero.css'
import './styles/mixer.css'
import './styles/reel.css'
import './styles/cues.css'
import './styles/tiers.css'
import './styles/studio.css'
import './styles/dialogs.css'
import './styles/footer.css'

// The production build emits its CSS as a <link> appended after the module script tag.
// Wait for every stylesheet to load, then for the four inlined variable fonts to decode,
// before mounting the app. That way the first painted frame already uses Syne / Instrument
// Sans / JetBrains Mono metrics — no fallback-font swap, no layout shift at load.
function whenStylesReady() {
  const links = Array.from(document.querySelectorAll('link[rel="stylesheet"]'))
  if (!links.length) return Promise.resolve()
  return Promise.all(
    links.map((link) => {
      if (link.sheet) return Promise.resolve()
      return new Promise((resolve) => {
        link.addEventListener('load', resolve, { once: true })
        link.addEventListener('error', resolve, { once: true })
      })
    })
  )
}

const faces = [
  '400 16px "Syne"',
  '800 80px "Syne"',
  '400 16px "Instrument Sans"',
  '700 16px "Instrument Sans"',
  'italic 400 16px "Instrument Sans"',
  '500 12px "JetBrains Mono"',
  '700 12px "JetBrains Mono"',
]

function boot() {
  createApp(App).mount('#app')
}

if (typeof document !== 'undefined' && document.fonts && document.fonts.load) {
  const ready = whenStylesReady().then(() => {
    const loads = faces.map((f) => document.fonts.load(f).catch(() => null))
    return Promise.all(loads).then(() => document.fonts.ready)
  })
  Promise.race([
    ready,
    new Promise((resolve) => setTimeout(resolve, 2200)),
  ]).then(boot, boot)
} else {
  whenStylesReady().then(boot, boot)
}
