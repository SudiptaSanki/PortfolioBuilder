import { createApp } from 'vue'
import './assets/fonts.css'
import './styles/base.css'
import './styles/hero.css'
import './styles/sections.css'
import './styles/dialog.css'
import App from './App.vue'
import { store } from './store.js'

// lightweight QA hook: read-only view of the UI state for the verification harness
window.__rwStore = store

createApp(App).mount('#app')
