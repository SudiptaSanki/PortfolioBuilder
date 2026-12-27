import { ref, computed, onMounted, onUnmounted } from 'vue'

export const ROUTES = [
  { id: 'overview', hash: '#/', num: '01', label: 'Overview', title: 'Overview' },
  { id: 'seminars', hash: '#/seminars', num: '02', label: 'Seminars', title: 'Seminars & Reading Lists' },
  { id: 'scansion', hash: '#/scansion', num: '03', label: 'Scansion Lab', title: 'Scansion Lab' },
  { id: 'office-hours', hash: '#/office-hours', num: '04', label: 'Office Hours', title: 'Office Hours & Dissertation Desk' },
]

const VALID = new Set(ROUTES.map((r) => r.id))

export function parseHash(hash) {
  const raw = (hash || '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase()
  if (VALID.has(raw)) return raw
  return 'overview'
}

export function useRoute() {
  const view = ref(typeof window !== 'undefined' ? parseHash(window.location.hash) : 'overview')

  const route = computed(() => ROUTES.find((r) => r.id === view.value) || ROUTES[0])

  function sync() {
    const next = parseHash(window.location.hash)
    if (!window.location.hash || !VALID.has(window.location.hash.replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase())) {
      try {
        history.replaceState(null, '', next === 'overview' ? '#/' : '#/' + next)
      } catch {
        /* noop */
      }
    }
    view.value = next
  }

  function go(id) {
    const target = VALID.has(id) ? id : 'overview'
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
