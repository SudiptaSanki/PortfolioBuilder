/* Inline SVG icon set — consistent 1.7 stroke, currentColor, aria-hidden. */

const S = ({ size = 16, children, ...rest }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    focusable="false"
    {...rest}
  >
    {children}
  </svg>
);

export const PeakMark = ({ size = 36 }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
    <rect x="1.5" y="1.5" width="45" height="45" rx="10" fill="none" stroke="currentColor" strokeWidth="1.6" opacity=".55" />
    <path d="M6 37 19.5 15l5.6 9.2L29 18l12.5 19z" fill="currentColor" opacity=".16" />
    <path d="M6 37 19.5 15l5.6 9.2L29 18l12.5 19" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
    <path d="M15.6 21.8l3.9-6.8 3.4 5.5-2.5 2.1-2.1-2.8z" fill="currentColor" />
    <circle cx="36.5" cy="12.5" r="3.2" fill="none" stroke="currentColor" strokeWidth="1.6" />
    <path d="M36.5 7.8v1.6M36.5 15.6v1.6M31.8 12.5h1.6M39.6 12.5h1.6" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
  </svg>
);

export const MenuIcon = ({ size = 20 }) => (
  <S size={size}><path d="M4 7h16M4 12h16M4 17h10" /></S>
);
export const CloseIcon = ({ size = 20 }) => (
  <S size={size}><path d="M6 6l12 12M18 6L6 18" /></S>
);
export const SpeakerOn = ({ size = 16 }) => (
  <S size={size}><path d="M4 9.5v5h3.2L12 18V6L7.2 9.5H4z" /><path d="M15.5 9a4.4 4.4 0 010 6M18 6.5a8 8 0 010 11" /></S>
);
export const SpeakerOff = ({ size = 16 }) => (
  <S size={size}><path d="M4 9.5v5h3.2L12 18V6L7.2 9.5H4z" /><path d="M15.5 9.5l5 5M20.5 9.5l-5 5" /></S>
);
export const CalendarIcon = ({ size = 16 }) => (
  <S size={size}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 9.5h17M8 3v4M16 3v4" /></S>
);
export const ArrowRight = ({ size = 16 }) => (
  <S size={size}><path d="M4 12h15M13 6l6 6-6 6" /></S>
);
export const ArrowUpRight = ({ size = 16 }) => (
  <S size={size}><path d="M7 17L17 7M8.5 7H17v8.5" /></S>
);
export const ArrowDown = ({ size = 16 }) => (
  <S size={size}><path d="M12 4v15M6 13l6 6 6-6" /></S>
);
export const ArrowLeft = ({ size = 16 }) => (
  <S size={size}><path d="M20 12H5M11 6l-6 6 6 6" /></S>
);
export const FlipIcon = ({ size = 15 }) => (
  <S size={size}><path d="M4 8h13l-3-3M20 16H7l3 3" /><path d="M19 8v3M5 16v-3" opacity=".6" /></S>
);
export const SearchIcon = ({ size = 16 }) => (
  <S size={size}><circle cx="11" cy="11" r="6.5" /><path d="M16 16l4.2 4.2" /></S>
);
export const ResetIcon = ({ size = 15 }) => (
  <S size={size}><path d="M4.5 12a7.5 7.5 0 101.9-5" /><path d="M4.5 4.5V9h4.5" /></S>
);
export const CheckIcon = ({ size = 16 }) => (
  <S size={size}><path d="M5 12.5l4.5 4.5L19 7" /></S>
);
export const SnowIcon = ({ size = 16 }) => (
  <S size={size}><path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.4 4.6L12 6.6l2.6-2M9.4 19.4l2.6-2 2.6 2" /></S>
);
export const WindIcon = ({ size = 16 }) => (
  <S size={size}><path d="M3 8.5h10.5a2.8 2.8 0 10-2.7-3.6M3 12.5h15a2.8 2.8 0 11-2.7 3.6M3 16.5h7.5a2.5 2.5 0 11-2.4 3.2" /></S>
);
export const MountainIcon = ({ size = 16 }) => (
  <S size={size}><path d="M3 19l6.5-11 4 6.5L16 11l5 8z" /><path d="M8 11l1.5 2 1.5-1.5" /></S>
);
export const ClockIcon = ({ size = 16 }) => (
  <S size={size}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></S>
);
