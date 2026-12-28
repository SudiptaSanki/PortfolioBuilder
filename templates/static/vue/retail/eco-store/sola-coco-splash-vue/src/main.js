import { createApp } from 'vue'
import App from './App.vue'

import './assets/fonts.css'
import './styles/base.css'
import './styles/header.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/dialogs.css'

// Wait for the self-hosted WOFF2 faces (inlined as data URIs) before mounting,
// so the first paint already has final font metrics (Zero-CLS) and the 3D can
// label canvas can draw its wordmark with Bricolage Grotesque.
async function boot() {
  try {
    const loads = [
      document.fonts.load('800 176px "Bricolage Grotesque"'),
      document.fonts.load('700 20px "Bricolage Grotesque"'),
      document.fonts.load('600 16px "Bricolage Grotesque"'),
      document.fonts.load('400 16px "Instrument Sans"'),
      document.fonts.load('500 16px "Instrument Sans"'),
      document.fonts.load('600 14px "Instrument Sans"'),
    ]
    await Promise.race([Promise.all(loads), new Promise((r) => setTimeout(r, 1400))])
    await Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))])
  } catch (err) {
    /* mount regardless */
  }
  createApp(App).mount('#app')
}

boot()
