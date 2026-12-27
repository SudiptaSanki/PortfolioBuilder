import { ref } from 'vue'

// Cross-view hand-off: clicking "Open seminar card" in the reading ledger or
// the Scansion Lab log jumps to Seminars and flips that exact card.
export const pendingSeminar = ref(null)
export const pendingCategory = ref('All')
export const pendingQuery = ref('')

export function requestSeminar(id, category = 'All') {
  pendingSeminar.value = id
  pendingCategory.value = category
  pendingQuery.value = ''
  window.location.hash = '#/seminars'
}
