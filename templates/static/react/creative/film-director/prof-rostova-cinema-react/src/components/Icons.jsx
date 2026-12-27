/* Tiny inline icon set — stroke follows currentColor, no external requests. */

export const ArrowUpRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <path d="M4 14L14 4M6.5 4H14v7.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowRight = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 9h12M10.5 4.5L15 9l-4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ArrowDown = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 3v12M4.5 10.5L9 15l4.5-4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDown = ({ size = 14 }) => (
  <svg width={size} height={size} viewBox="0 0 14 14" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SpeakerOn = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 8v4h3l4 3V5L6 8H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12.5 7.2a4 4 0 010 5.6M14.8 5a7 7 0 010 10" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const SpeakerOff = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 8v4h3l4 3V5L6 8H3z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M13 7.5l4 5M17 7.5l-4 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

export const MenuIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 6h14M3 10h14M3 14h14" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const CloseIcon = ({ size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 20 20" fill="none" aria-hidden="true" focusable="false">
    <path d="M4.5 4.5l11 11M15.5 4.5l-11 11" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
  </svg>
);

export const CalendarIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <rect x="2.5" y="4" width="13" height="11.5" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M2.5 7.5h13M6 2.5V5M12 2.5V5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const PinIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <path d="M9 16s5-4.4 5-8.3A5 5 0 004 7.7C4 11.6 9 16 9 16z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
    <circle cx="9" cy="7.6" r="1.7" stroke="currentColor" strokeWidth="1.4" />
  </svg>
);

export const ClockIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
    <path d="M9 5.2V9l2.6 1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const MailIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <rect x="2.5" y="4" width="13" height="10" rx="2" stroke="currentColor" strokeWidth="1.4" />
    <path d="M3.2 5.2L9 9.7l5.8-4.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const FlipIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 18 18" fill="none" aria-hidden="true" focusable="false">
    <path d="M3 9a6 6 0 0110.4-4.1M15 9a6 6 0 01-10.4 4.1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M13.6 2.4v2.8h-2.8M4.4 15.6v-2.8h2.8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ApertureIcon = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="38" height="38" rx="9" stroke="currentColor" strokeWidth="1.4" />
    <rect x="7" y="12" width="26" height="16" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
    <circle cx="20" cy="20" r="5.4" stroke="#F59E0B" strokeWidth="1.6" />
    <circle cx="20" cy="20" r="1.8" fill="#06B6D4" />
    <path d="M7 12l3.2-3.2h23.6L31 12M7 28l3.2 3.2h23.6L31 28" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" opacity=".55" />
  </svg>
);
