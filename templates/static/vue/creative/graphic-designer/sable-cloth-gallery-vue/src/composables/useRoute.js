import { ref, computed, onMounted, onUnmounted } from 'vue'

export const ROUTES = [
  { id: 'gallery', hash: '#/', label: 'Gallery', title: 'The Barrel Wall' },
  { id: 'editions', hash: '#/editions', label: 'Editions', title: 'The 2026 Editions' },
  { id: 'lab', hash: '#/lab', label: 'Cloth Lab', title: 'Cloth Tension & Ink Screen Lab' },
  { id: 'studio', hash: '#/studio', label: 'Studio', title: 'The Studio' },
]

const VALID = new Set(ROUTES.map((r) => r.id))

export function parseHash(hash) {
  const raw = (hash || '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase()
  return VALID.has(raw) ? raw : 'gallery'
}

export function useRoute() {
  const view = ref(typeof window !== 'undefined' ? parseHash(window.location.hash) : 'gallery')
  const route = computed(() => ROUTES.find((r) => r.id === view.value) || ROUTES[0])

  function sync() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase()
    const next = parseHash(window.location.hash)
    if (!VALID.has(raw)) {
      try {
        history.replaceState(null, '', next === 'gallery' ? '#/' : '#/' + next)
      } catch {
        /* ignore */
      }
    }
    if (view.value !== next) view.value = next
  }

  function go(id) {
    const target = VALID.has(id) ? id : 'gallery'
    const r = ROUTES.find((x) => x.id === target)
    if (window.location.hash === r.hash) {
      sync()
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      return
    }
    window.location.hash = r.hash
  }

  onMounted(() => {
    sync()
    window.addEventListener('hashchange', sync)
  })
  onUnmounted(() => {
    window.removeEventListener('hashchange', sync)
  })

  return { view, route, routes: ROUTES, go, sync }
}
