<script setup>
import { ref, watch, onMounted, onUnmounted, nextTick } from 'vue'
import { ROUTES } from '../composables/useRoute'
import { useAudio } from '../composables/useAudio'

const props = defineProps({
  view: { type: String, required: true },
})

const { enabled, toggle, playKey, playReturn, playPage } = useAudio()

const scrolled = ref(false)
const menuOpen = ref(false)
const burger = ref(null)

const solid = () => props.view !== 'overview' || scrolled.value

function onScroll() {
  scrolled.value = window.scrollY > 24
}

function openMenu() {
  menuOpen.value = true
  playKey(0.8)
  nextTick(() => {
    const first = document.querySelector('#mobile-menu a')
    if (first) first.focus({ preventScroll: true })
  })
}

function closeMenu(refocus = true) {
  if (!menuOpen.value) return
  menuOpen.value = false
  if (refocus && burger.value) burger.value.focus({ preventScroll: true })
}

function toggleMenu() {
  if (menuOpen.value) closeMenu()
  else openMenu()
}

function onNav() {
  playPage()
  if (menuOpen.value) closeMenu(false)
}

function onKey(e) {
  if (e.key === 'Escape' && menuOpen.value) {
    e.preventDefault()
    closeMenu()
  }
}

function onResize() {
  if (window.innerWidth >= 960 && menuOpen.value) closeMenu(false)
}

watch(
  () => props.view,
  () => {
    closeMenu(false)
  }
)

watch(menuOpen, (isOpen) => {
  document.body.classList.toggle('no-scroll', isOpen)
})

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
  window.addEventListener('keydown', onKey)
  window.addEventListener('resize', onResize)
})
onUnmounted(() => {
  window.removeEventListener('scroll', onScroll)
  window.removeEventListener('keydown', onKey)
  window.removeEventListener('resize', onResize)
  document.body.classList.remove('no-scroll')
})
</script>

<template>
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-head" :class="{ 'is-solid': solid(), 'is-open': menuOpen }">
    <div class="head-in">
      <a class="brand" href="#/" aria-label="Prof. Mateo Alvarez — home" @click="onNav">
        <span class="brand-mark" aria-hidden="true">A<span>·</span></span>
        <span class="brand-text">
          <span class="brand-name">ALVAREZ <i>·</i> LIT</span>
          <span class="brand-sub">Calderbridge · Comp. Lit. &amp; Philosophy</span>
        </span>
      </a>

      <nav class="nav-desk" aria-label="Primary">
        <a
          v-for="r in ROUTES"
          :key="r.id"
          :href="r.hash"
          class="nav-link"
          :class="{ active: view === r.id }"
          :aria-current="view === r.id ? 'page' : undefined"
          @click="onNav"
        >
          <span class="nav-num">{{ r.num }}</span>{{ r.label }}
        </a>
      </nav>

      <div class="head-tools">
        <button
          type="button"
          class="sound-btn"
          :class="{ 'is-on': enabled }"
          :aria-pressed="enabled"
          aria-label="Toggle typewriter and page-turn sound"
          data-sound-toggle
          @click="toggle"
        >
          <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
            <path d="M4 9v6h4l5 4V5L8 9H4z" fill="currentColor" />
            <path v-if="enabled" d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
            <path v-else d="M16 9l5 6M21 9l-5 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" />
          </svg>
          <span class="sound-label">Sound <b>{{ enabled ? 'on' : 'off' }}</b></span>
        </button>

        <button
          ref="burger"
          type="button"
          class="burger"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Close menu' : 'Open menu'"
          data-burger
          @click="toggleMenu"
        >
          <span></span><span></span><span></span>
        </button>
      </div>
    </div>
  </header>

  <div
    id="mobile-menu"
    class="drawer"
    :class="{ open: menuOpen }"
    :inert="!menuOpen"
    :aria-hidden="!menuOpen"
    role="dialog"
    aria-modal="true"
    aria-label="Site menu"
  >
    <nav class="drawer-nav" aria-label="Mobile">
      <a
        v-for="r in ROUTES"
        :key="r.id"
        :href="r.hash"
        class="drawer-link"
        :class="{ active: view === r.id }"
        :aria-current="view === r.id ? 'page' : undefined"
        @click="onNav"
      >
        <span class="drawer-num">{{ r.num }}</span>
        <span class="drawer-label">{{ r.label }}</span>
      </a>
    </nav>
    <div class="drawer-foot">
      <p class="drawer-note">
        Office hours<br />
        <b>Tue 14:00–16:30</b> · <b>Thu 10:00–12:00</b><br />
        Room 14, Old Library Court
      </p>
      <button
        type="button"
        class="drawer-sound"
        :class="{ 'is-on': enabled }"
        :aria-pressed="enabled"
        @click="toggle"
      >
        <span class="dot"></span> Typewriter &amp; page-turn sound — {{ enabled ? 'on' : 'off' }}
      </button>
      <a class="drawer-cta" href="#/office-hours" @click="onNav">Book a desk <span aria-hidden="true">→</span></a>
    </div>
  </div>
</template>

<style scoped>
.skip-link {
  position: fixed;
  top: -60px;
  left: 16px;
  z-index: 200;
  background: var(--vermilion);
  color: var(--mist);
  font: 600 13px/1 var(--font-sans);
  padding: 14px 18px;
  text-decoration: none;
  transition: top 0.18s ease;
}
.skip-link:focus {
  top: 12px;
}

.site-head {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 80;
  height: var(--head-h);
  display: flex;
  align-items: center;
  border-bottom: 1px solid transparent;
  transition: background-color 0.35s ease, border-color 0.35s ease, backdrop-filter 0.35s ease;
}
.site-head.is-solid {
  background: rgba(16, 18, 24, 0.9);
  backdrop-filter: blur(14px) saturate(1.2);
  -webkit-backdrop-filter: blur(14px) saturate(1.2);
  border-bottom-color: var(--line);
}
.site-head.is-open {
  background: #101218;
  border-bottom-color: var(--line);
}

.head-in {
  width: 100%;
  max-width: 1440px;
  margin: 0 auto;
  padding: 0 clamp(16px, 3.2vw, 44px);
  display: flex;
  align-items: center;
  gap: 24px;
}

.brand {
  display: inline-flex;
  align-items: center;
  gap: 11px;
  text-decoration: none;
  color: var(--mist);
  min-height: 44px;
}
.brand-mark {
  width: 34px;
  height: 34px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(244, 245, 247, 0.4);
  font-family: var(--font-display);
  font-weight: 800;
  font-style: italic;
  font-size: 20px;
  line-height: 1;
  color: var(--mist);
  flex: none;
}
.brand-mark span {
  color: var(--vermilion);
  font-style: normal;
}
.brand-text {
  display: flex;
  flex-direction: column;
  gap: 3px;
  line-height: 1;
}
.brand-name {
  font-family: var(--font-display);
  font-weight: 800;
  font-size: 15px;
  letter-spacing: 0.08em;
}
.brand-name i {
  color: var(--vermilion);
  font-style: normal;
  margin: 0 2px;
}
.brand-sub {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--muted);
}

.nav-desk {
  margin-left: auto;
  display: flex;
  align-items: center;
  gap: clamp(14px, 2vw, 30px);
}
.nav-link {
  position: relative;
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  padding: 10px 0;
  font-family: var(--font-sans);
  font-weight: 500;
  font-size: 14px;
  letter-spacing: 0.01em;
  color: var(--mist-3);
  text-decoration: none;
  transition: color 0.2s ease;
  white-space: nowrap;
}
.nav-num {
  font-family: var(--font-mono);
  font-size: 9px;
  letter-spacing: 0.08em;
  color: var(--muted);
  transition: color 0.2s ease;
}
.nav-link::after {
  content: '';
  position: absolute;
  left: 0;
  right: 0;
  bottom: 2px;
  height: 2px;
  background: var(--vermilion);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.28s cubic-bezier(0.2, 0.7, 0.2, 1);
}
.nav-link:hover,
.nav-link.active {
  color: var(--mist);
}
.nav-link:hover .nav-num,
.nav-link.active .nav-num {
  color: var(--vermilion);
}
.nav-link.active::after {
  transform: scaleX(1);
}

.head-tools {
  display: flex;
  align-items: center;
  gap: 10px;
}
.sound-btn {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 38px;
  padding: 0 12px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--mist-3);
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  cursor: pointer;
  transition: border-color 0.2s ease, color 0.2s ease, background-color 0.2s ease;
}
.sound-btn:hover {
  color: var(--mist);
  border-color: rgba(244, 245, 247, 0.4);
}
.sound-btn b {
  font-weight: 500;
  color: var(--mist);
}
.sound-btn.is-on {
  border-color: var(--vermilion);
  color: var(--vermilion-2);
  background: rgba(225, 29, 72, 0.12);
}
.sound-btn.is-on b {
  color: var(--vermilion-2);
}

.burger {
  display: none;
  width: 42px;
  height: 42px;
  border: 1px solid var(--line);
  background: transparent;
  cursor: pointer;
  padding: 0;
  position: relative;
  z-index: 90;
}
.burger span {
  position: absolute;
  left: 11px;
  right: 11px;
  height: 1.5px;
  background: var(--mist);
  transition: transform 0.28s ease, opacity 0.2s ease, top 0.28s ease;
}
.burger span:nth-child(1) {
  top: 14px;
}
.burger span:nth-child(2) {
  top: 20px;
}
.burger span:nth-child(3) {
  top: 26px;
}
.is-open .burger span:nth-child(1) {
  top: 20px;
  transform: rotate(45deg);
}
.is-open .burger span:nth-child(2) {
  opacity: 0;
}
.is-open .burger span:nth-child(3) {
  top: 20px;
  transform: rotate(-45deg);
}

.drawer {
  position: fixed;
  inset: 0;
  z-index: 70;
  background: #101218;
  background-image: radial-gradient(ellipse at 82% 12%, rgba(37, 99, 235, 0.16), transparent 55%),
    radial-gradient(ellipse at 12% 88%, rgba(225, 29, 72, 0.14), transparent 55%);
  padding: calc(var(--head-h) + 20px) 22px 28px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  opacity: 0;
  visibility: hidden;
  transform: translateY(-8px);
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s linear 0.3s;
  overflow-y: auto;
}
.drawer.open {
  opacity: 1;
  visibility: visible;
  transform: none;
  transition: opacity 0.3s ease, transform 0.3s ease, visibility 0s;
}
.drawer-nav {
  display: flex;
  flex-direction: column;
  border-top: 1px solid var(--line);
}
.drawer-link {
  display: flex;
  align-items: baseline;
  gap: 16px;
  padding: 15px 2px;
  border-bottom: 1px solid var(--line);
  text-decoration: none;
  color: var(--mist);
}
.drawer-num {
  font-family: var(--font-mono);
  font-size: 10px;
  letter-spacing: 0.12em;
  color: var(--muted);
  width: 24px;
}
.drawer-label {
  font-family: var(--font-display);
  font-weight: 600;
  font-size: clamp(30px, 8.5vw, 44px);
  line-height: 1.05;
  letter-spacing: -0.01em;
}
.drawer-link.active .drawer-label,
.drawer-link.active .drawer-num {
  color: var(--vermilion-2);
}
.drawer-foot {
  margin-top: 28px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}
.drawer-note {
  margin: 0;
  font-family: var(--font-mono);
  font-size: 11px;
  line-height: 1.8;
  letter-spacing: 0.05em;
  color: var(--muted);
  text-transform: uppercase;
}
.drawer-note b {
  color: var(--mist-2);
  font-weight: 500;
}
.drawer-sound {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  align-self: flex-start;
  min-height: 42px;
  padding: 0 4px;
  background: none;
  border: 0;
  color: var(--mist-2);
  font-family: var(--font-mono);
  font-size: 11px;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  cursor: pointer;
}
.drawer-sound .dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  border: 1px solid var(--muted);
}
.drawer-sound.is-on {
  color: var(--vermilion-2);
}
.drawer-sound.is-on .dot {
  background: var(--vermilion);
  border-color: var(--vermilion);
  box-shadow: 0 0 10px rgba(225, 29, 72, 0.7);
}
.drawer-cta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 50px;
  padding: 0 18px;
  background: var(--vermilion);
  color: var(--mist);
  text-decoration: none;
  font-family: var(--font-sans);
  font-weight: 600;
  font-size: 13px;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}

@media (max-height: 560px) and (min-width: 600px) {
  .drawer {
    padding-top: calc(var(--head-h) + 10px);
    padding-bottom: 14px;
    flex-direction: row;
    align-items: center;
    justify-content: center;
    gap: 34px;
    overflow-y: auto;
  }
  .drawer-nav {
    flex: 1 1 52%;
    max-width: 470px;
  }
  .drawer-link {
    padding: 8px 2px;
    gap: 12px;
  }
  .drawer-label {
    font-size: 25px;
  }
  .drawer-num {
    font-size: 9px;
    width: 20px;
  }
  .drawer-foot {
    flex: 1 1 40%;
    max-width: 330px;
    margin-top: 0;
    gap: 10px;
  }
  .drawer-note {
    font-size: 9px;
    line-height: 1.65;
  }
  .drawer-sound {
    min-height: 32px;
    font-size: 9px;
  }
  .drawer-cta {
    min-height: 40px;
    font-size: 11px;
    padding: 0 14px;
  }
}

@media (max-width: 959px) {
  .nav-desk {
    display: none;
  }
  .burger {
    display: block;
  }
  .head-tools {
    margin-left: auto;
  }
  .head-in {
    gap: 12px;
  }
}

@media (max-width: 560px) {
  .sound-btn {
    width: 42px;
    padding: 0;
    justify-content: center;
  }
  .sound-label {
    display: none;
  }
  .brand-sub {
    display: none;
  }
  .brand-name {
    font-size: 14px;
  }
  .brand-mark {
    width: 30px;
    height: 30px;
    font-size: 18px;
  }
}
</style>
