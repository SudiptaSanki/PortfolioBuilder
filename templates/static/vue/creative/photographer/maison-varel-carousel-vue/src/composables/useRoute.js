import { ref, shallowRef, onMounted, onUnmounted } from 'vue'
import { PLATES, plateBySlug } from '../data/plates.js'

// Tiny hash router (zero dependency, works from file://, any static host and
// CodeSandbox csb.app):
//   #/                      Work — the 3D plate carousel
//   #/index                 Index — the typographic ledger
//   #/work/{slug}           Work + open Editorial Case Study Sheet
//   #/index/{slug}          Index + open Editorial Case Study Sheet
//   #/about                 About sheet      (#/about?from=index returns to Index)
//   #/contact               Contact sheet    (#/contact?from=index returns to Index)
//
// Unknown or malformed hashes fall back to Work and are normalised with
// history.replaceState, so a typo never strands a visitor on a blank screen.

export const NAV = [
  { id: 'work', label: 'Work', hash: '#/' },
  { id: 'index', label: 'Index', hash: '#/index' },
  { id: 'about', label: 'About', hash: '#/about' },
  { id: 'contact', label: 'Contact', hash: '#/contact' },
]

function parse(hash) {
  const raw = (hash || '').replace(/^#\/?/, '')
  const [pathPart, queryPart = ''] = raw.split('?')
  const segs = pathPart
    .split('/')
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean)
  const params = new URLSearchParams(queryPart)
  const from = params.get('from') === 'index' ? 'index' : 'work'
  const [first, second] = segs

  if (first === 'index') {
    const plate = second ? plateBySlug(second) : null
    return {
      valid: !second || !!plate,
      base: 'index',
      view: plate ? 'sheet' : 'index',
      sheet: plate ? plate.slug : null,
      from: 'index',
    }
  }
  if (first === 'work' && second) {
    const plate = plateBySlug(second)
    return {
      valid: !!plate,
      base: 'work',
      view: plate ? 'sheet' : 'work',
      sheet: plate ? plate.slug : null,
      from: 'work',
    }
  }
  if (first === 'about' && !second) {
    return { valid: true, base: 'work', view: 'about', sheet: null, from }
  }
  if (first === 'contact' && !second) {
    return { valid: true, base: 'work', view: 'contact', sheet: null, from }
  }
  return { valid: segs.length === 0, base: 'work', view: 'work', sheet: null, from: 'work' }
}

function canonical(r) {
  if (r.view === 'sheet') return `#/${r.base}/${r.sheet}`
  if (r.view === 'index') return '#/index'
  if (r.view === 'about') return r.from === 'index' ? '#/about?from=index' : '#/about'
  if (r.view === 'contact') return r.from === 'index' ? '#/contact?from=index' : '#/contact'
  return '#/'
}

export function useRoute() {
  const route = shallowRef(parse(typeof window !== 'undefined' ? window.location.hash : ''))

  function sync() {
    const next = parse(window.location.hash)
    if (!next.valid) {
      const fixed = canonical(next)
      try {
        history.replaceState(null, '', fixed)
      } catch {
        /* ignore — location.hash still resolves to Work */
      }
    }
    route.value = next
  }

  function navigate(hash) {
    if (!hash) hash = '#/'
    if (window.location.hash === hash) {
      sync()
      return
    }
    window.location.hash = hash
  }

  function targetFor(target) {
    // target: 'work' | 'index' | 'about' | 'contact'
    const base = route.value.base
    if (target === 'work') return '#/'
    if (target === 'index') return '#/index'
    return base === 'index' ? `#/${target}?from=index` : `#/${target}`
  }

  function openSheet(slug) {
    const base = route.value.base === 'index' ? 'index' : 'work'
    navigate(`#/${base}/${slug}`)
  }

  function closeSheet() {
    const base = route.value.base === 'index' ? 'index' : 'work'
    navigate(base === 'index' ? '#/index' : '#/')
  }

  function stepSheet(dir) {
    if (route.value.view !== 'sheet') return
    const idx = PLATES.findIndex((p) => p.slug === route.value.sheet)
    if (idx < 0) return
    const next = PLATES[(idx + dir + PLATES.length) % PLATES.length]
    navigate(`#/${route.value.base}/${next.slug}`)
  }

  function closeOverlay() {
    if (route.value.view === 'about' || route.value.view === 'contact') {
      navigate(route.value.from === 'index' ? '#/index' : '#/')
    } else if (route.value.view === 'sheet') {
      closeSheet()
    }
  }

  function goBase() {
    navigate(route.value.base === 'index' ? '#/index' : '#/')
  }

  onMounted(() => {
    sync()
    if (!window.location.hash) {
      try {
        history.replaceState(null, '', '#/')
      } catch {
        /* ignore */
      }
    }
    window.addEventListener('hashchange', sync)
  })
  onUnmounted(() => window.removeEventListener('hashchange', sync))

  return { route, navigate, targetFor, openSheet, closeSheet, stepSheet, closeOverlay, goBase, sync }
}
