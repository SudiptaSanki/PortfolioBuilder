'use client';

import { useBooking } from './BookingProvider.jsx';
import { useAudio } from './AudioProvider.jsx';

export default function BookingOpenButton({ label = 'Open the booking form', className = 'btn btn--emerald', animate = true } = {}) {
  const { openBooking } = useBooking();
  const { play } = useAudio();
  return (
    <button
      type="button"
      className={className}
      onClick={() => { play('tick'); openBooking(); }}
      data-testid="booking-open"
    >
      {label} {animate && <span aria-hidden="true">→</span>}
    </button>
  );
}
