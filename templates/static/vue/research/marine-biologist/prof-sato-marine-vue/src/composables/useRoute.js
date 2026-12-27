import { ref, computed, onMounted, onUnmounted } from 'vue'

export const ROUTES = [
  { id: 'stage', hash: '#/', num: '01', label: 'Stage', title: 'Stage' },
  { id: 'courses', hash: '#/courses', num: '02', label: 'Field Courses', title: 'Field Courses' },
  { id: 'lab', hash: '#/lab', num: '03', label: 'Reef Lab', title: 'Reef Lab' },
  { id: 'vessel', hash: '#/vessel', num: '04', label: 'Vessel', title: 'Vessel & Advising' },
]

const VALID = new Set(ROUTES.map((r) => r.id))

export function parseHash(hash) {
  const raw = (hash || '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase()
  if (VALID.has(raw)) return raw
  return 'stage'
}

export function useRoute() {
  const view = ref(typeof window !== 'undefined' ? parseHash(window.location.hash) : 'stage')

  const route = computed(() => ROUTES.find((r) => r.id === view.value) || ROUTES[0])

  function sync() {
    const next = parseHash(window.location.hash)
    const rawId = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase()
    if (!window.location.hash || !VALID.has(rawId)) {
      try {
        history.replaceState(null, '', next === 'stage' ? '#/' : '#/' + next)
      } catch {
        /* noop */
      }
    }
    view.value = next
  }

  function go(id) {
    const target = VALID.has(id) ? id : 'stage'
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
