import { ref } from 'vue'

// Shared filter state so a bench row on the Chambers view (or a bench link in
// the footer) can hand the reader over to Precedents already filtered.
const category = ref('all')
const query = ref('')
const skipNextReset = ref(false)

export function usePrecedentsState() {
  function setCategory(cat) {
    category.value = cat
    query.value = ''
    skipNextReset.value = false
  }
  function openCategory(cat) {
    category.value = cat
    query.value = ''
  }
  function reset() {
    category.value = 'all'
    query.value = ''
  }
  return { category, query, skipNextReset, setCategory, openCategory, reset }
}
