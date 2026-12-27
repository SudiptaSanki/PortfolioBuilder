import { ref, computed, onMounted, onUnmounted } from 'vue'

export const ROUTES = [
  { id: 'chambers', hash: '#/', num: '01', label: 'Chambers', title: 'Chambers' },
  { id: 'precedents', hash: '#/precedents', num: '02', label: 'Precedents', title: 'Precedents & Case Briefs' },
  { id: 'royalty-lab', hash: '#/royalty-lab', num: '03', label: 'Royalty Lab', title: 'The Royalty Lab' },
  { id: 'consult', hash: '#/consult', num: '04', label: 'Consult', title: 'Consult Chambers' },
]

const VALID = new Set(ROUTES.map((r) => r.id))

export function parseHash(hash) {
  const raw = (hash || '')
    .replace(/^#\/?/, '')
    .replace(/\/+$/, '')
    .toLowerCase()
  if (VALID.has(raw)) return raw
  return 'chambers'
}

export function useRoute() {
  const view = ref(typeof window !== 'undefined' ? parseHash(window.location.hash) : 'chambers')

  const route = computed(() => ROUTES.find((r) => r.id === view.value) || ROUTES[0])

  function sync() {
    const raw = (window.location.hash || '').replace(/^#\/?/, '').replace(/\/+$/, '').toLowerCase()
    const next = parseHash(window.location.hash)
    if (!VALID.has(raw)) {
      try {
        history.replaceState(null, '', next === 'chambers' ? '#/' : '#/' + next)
      } catch {
        /* noop */
      }
    }
    view.value = next
  }

  function go(id) {
    const target = VALID.has(id) ? id : 'chambers'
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
