import { createApp } from 'vue'
import App from './App.vue'

import './assets/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/dialogs.css'

// Wait for the self-hosted WOFF2 faces (inlined as data URIs) before mounting,
// so the first paint already has final font metrics (Zero-CLS) and the WebGL
// legend atlas can draw glyphs with Chakra Petch.
async function boot() {
  try {
    const loads = [
      document.fonts.load('500 20px "Chakra Petch"'),
      document.fonts.load('600 20px "Chakra Petch"'),
      document.fonts.load('700 64px "Chakra Petch"'),
      document.fonts.load('400 16px "Geist"'),
      document.fonts.load('500 14px "Geist"'),
      document.fonts.load('600 15px "Geist"'),
      document.fonts.load('400 13px "Geist Mono"'),
      document.fonts.load('500 14px "Geist Mono"'),
    ]
    await Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 1400))])
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))])
  } catch (err) {
    /* mount regardless */
  }
  createApp(App).mount('#app')
}

boot()
