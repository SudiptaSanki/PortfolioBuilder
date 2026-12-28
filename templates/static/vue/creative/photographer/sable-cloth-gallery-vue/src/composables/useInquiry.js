import { ref } from 'vue'

// One <dialog> for the whole app. Cards and buttons call openInquiry(editionId)
// and the dialog opens with that edition already selected. "general" opens the
// form on the studio-visit / general question option.
const isOpen = ref(false)
const editionId = ref('')

export function openInquiry(id = 'general') {
  editionId.value = id || 'general'
  isOpen.value = true
}

export function closeInquiry() {
  isOpen.value = false
}

export function useInquiry() {
  return { isOpen, editionId, openInquiry, closeInquiry }
}
