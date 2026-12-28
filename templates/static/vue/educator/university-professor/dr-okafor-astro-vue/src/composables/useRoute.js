import { ref, computed, onMounted, onUnmounted } from 'vue'

export const ROUTES = [
  { id: 'observatory', hash: '#/', num: '01', label: 'Observatory', title: 'Observatory' },
  { id: 'seminars', hash: '#/seminars', num: '02', label: 'Seminars', title: 'Seminars & Course Catalogue' },
  { id: 'transit-lab', hash: '#/transit-lab', num: '03', label: 'Transit Lab', title: 'Exoplanet Transit & Habitable-Zone Lab' },
  { id: 'office-hours', hash: '#/office-hours', num: '04', label: 'Office Hours', title: 'Office Hours & the Observing Desk' },
]

const VALID = new Set(ROUTES.map((r) => r.id))

export function parseHash(hash) {
  const raw = (hash || '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase()
  if (VALID.has(raw)) return raw
  return 'observatory'
}

export function useRoute() {
  const view = ref(typeof window !== 'undefined' ? parseHash(window.location.hash) : 'observatory')

  const route = computed(() => ROUTES.find((r) => r.id === view.value) || ROUTES[0])

  function sync() {
    const next = parseHash(window.location.hash)
    const rawId = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase()
    if (!window.location.hash || !VALID.has(rawId)) {
      try {
        history.replaceState(null, '', next === 'observatory' ? '#/' : '#/' + next)
      } catch {
        /* noop */
      }
    }
    view.value = next
  }

  function go(id) {
    const target = VALID.has(id) ? id : 'observatory'
    const r = ROUTES.find((x) => x.id === target)
    if (window.location.hash === r.hash) {
      sync()
      window.scrollTo({ top: 0, behavior: 'auto' })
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
