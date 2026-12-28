import { reactive } from 'vue'

// Shared UI state: the booking sheet is opened from the header, the hero and the
// visit panel, and is owned by one native <dialog> in App.vue.
export const ui = reactive({
  bookingOpen: false,
})

export function openBooking() {
  ui.bookingOpen = true
}

export function closeBooking() {
  ui.bookingOpen = false
}
