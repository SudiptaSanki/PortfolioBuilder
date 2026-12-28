// Shared UI state in a Svelte 5 rune module: the reservation <dialog> can be
// opened from the hero CTA, the visit section, and the mobile drawer.
export const ui = $state({ reserveOpen: false });

export function openReserve() {
  ui.reserveOpen = true;
}

export function closeReserve() {
  ui.reserveOpen = false;
}
