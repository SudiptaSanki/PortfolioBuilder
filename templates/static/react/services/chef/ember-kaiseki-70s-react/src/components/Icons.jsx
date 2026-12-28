const S = ({ size = 18, children, ...rest }) => (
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

export const EmberMark = ({ size = 34 }) => (
  <svg width={size} height={size} viewBox="0 0 40 40" fill="none" aria-hidden="true" focusable="false">
    <circle cx="20" cy="20" r="18.5" stroke="currentColor" strokeWidth="1.6" />
    <path
      d="M20 7.5c4 5.8 8.4 8.6 8.4 15.2a8.4 8.4 0 0 1-16.8 0c0-3.8 2.2-6.1 4.5-8.4.5 2.8 1.6 4 2.8 4.6-.5-4.4 0-8 1.1-11.4z"
      fill="#EA580C"
    />
    <path d="M20 21.5c1.7 2.2 3.3 3.4 3.3 5.5a3.3 3.3 0 0 1-6.6 0c0-2.1 1.6-3.3 3.3-5.5z" fill="#FAF7F2" />
  </svg>
);

export const MenuIcon = ({ size = 22 }) => (
  <S size={size}>
    <path d="M4 7h16M4 12h16M4 17h10" />
  </S>
);

export const CloseIcon = ({ size = 22 }) => (
  <S size={size}>
    <path d="M5 5l14 14M19 5L5 19" />
  </S>
);

export const SpeakerOn = ({ size = 16 }) => (
  <S size={size}>
    <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" />
    <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a7.8 7.8 0 0 1 0 11" />
  </S>
);

export const SpeakerOff = ({ size = 16 }) => (
  <S size={size}>
    <path d="M4 9.5v5h3.5L12 18V6L7.5 9.5H4z" />
    <path d="M16 9.5l5 5M21 9.5l-5 5" />
  </S>
);

export const ArrowRight = ({ size = 16 }) => (
  <S size={size}>
    <path d="M4 12h15M13 6l6 6-6 6" />
  </S>
);

export const ArrowUpRight = ({ size = 16 }) => (
  <S size={size}>
    <path d="M6 18L18 6M9 6h9v9" />
  </S>
);

export const ArrowDown = ({ size = 16 }) => (
  <S size={size}>
    <path d="M12 4v15M6 13l6 6 6-6" />
  </S>
);

export const CalendarIcon = ({ size = 16 }) => (
  <S size={size}>
    <rect x="3.5" y="5" width="17" height="15" rx="2" />
    <path d="M3.5 9.5h17M8 3v4M16 3v4" />
  </S>
);

export const SearchIcon = ({ size = 18 }) => (
  <S size={size}>
    <circle cx="10.5" cy="10.5" r="6.5" />
    <path d="M15.5 15.5L21 21" />
  </S>
);

export const ResetIcon = ({ size = 15 }) => (
  <S size={size}>
    <path d="M4 11a8 8 0 1 1 2.4 5.7M4 5v6h6" />
  </S>
);

export const FlipIcon = ({ size = 15 }) => (
  <S size={size}>
    <path d="M12 3v18M8 7L4 12l4 5M16 7l4 5-4 5" />
  </S>
);

export const PlusIcon = ({ size = 16 }) => (
  <S size={size}>
    <path d="M12 5v14M5 12h14" />
  </S>
);

export const ChevronIcon = ({ size = 18 }) => (
  <S size={size}>
    <path d="M6 9l6 6 6-6" />
  </S>
);

export const CheckIcon = ({ size = 16 }) => (
  <S size={size}>
    <path d="M5 12.5l4.5 4.5L19 7" />
  </S>
);

export const FlameIcon = ({ size = 20 }) => (
  <S size={size}>
    <path d="M12 3c2.8 4 6 6 6 10.5a6 6 0 0 1-12 0c0-2.6 1.5-4.2 3-5.8.3 1.9 1 2.7 1.9 3.3-.3-3 0-5.5 1.1-8z" />
  </S>
);

export const KnifeIcon = ({ size = 20 }) => (
  <S size={size}>
    <path d="M19.5 3.5c-5.2 1.2-9 4.6-11 10.2l-1.3 3.8 3.8-1.3c5.6-2 9-5.8 10.2-11l-.1-1.6-1.6-.1z" />
    <path d="M5 19l4.2-4.2" />
  </S>
);

export const BowlIcon = ({ size = 20 }) => (
  <S size={size}>
    <path d="M4 11h16c0 4.4-3.6 8-8 8s-8-3.6-8-8z" />
    <path d="M9 7.5c0-1.6 1.4-2.5 3-2.5s3 .9 3 2.5M8 19.5h8" />
  </S>
);

export const LeafIcon = ({ size = 20 }) => (
  <S size={size}>
    <path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14H5z" />
    <path d="M5 19c3-6 6.5-9 11-11" />
  </S>
);

export const ContrastIcon = ({ size = 18 }) => (
  <S size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5v17" />
    <path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor" stroke="none" />
  </S>
);

export const RimIcon = ({ size = 18 }) => (
  <S size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" strokeWidth="3" />
  </S>
);

export const WindowIcon = ({ size = 18 }) => (
  <S size={size}>
    <rect x="4" y="4" width="16" height="16" rx="1.5" />
    <path d="M12 4v16M4 12h16M4 4l16 16" />
  </S>
);

export const LocationIcon = ({ size = 16 }) => (
  <S size={size}>
    <path d="M12 21s7-6.1 7-11.5A7 7 0 0 0 5 9.5C5 14.9 12 21 12 21z" />
    <circle cx="12" cy="9.5" r="2.4" />
  </S>
);

export const ClockIcon = ({ size = 16 }) => (
  <S size={size}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3.2 2" />
  </S>
);
