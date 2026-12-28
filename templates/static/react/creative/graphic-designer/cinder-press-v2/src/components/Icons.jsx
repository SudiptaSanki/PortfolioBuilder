export function Mark({ size = 26 }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12.5" cy="16" r="8.2" stroke="#7C3AED" strokeWidth="2.4" />
      <circle cx="19.5" cy="16" r="8.2" stroke="#DDD6FE" strokeWidth="2.4" />
    </svg>
  );
}

const base = {
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.7,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
  focusable: false
};

export function ArrowUpRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
      <path d="M4 12 12 4M5.5 4H12v6.5" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
      <path d="M2.5 8h11M9.5 4l4 4-4 4" />
    </svg>
  );
}

export function ArrowDown({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
      <path d="M8 2.5v11M4 9.5l4 4 4-4" />
    </svg>
  );
}

export function Close({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 18 18" {...base}>
      <path d="M3.5 3.5l11 11M14.5 3.5l-11 11" />
    </svg>
  );
}

export function ChevronLeft({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
      <path d="M10 3 5 8l5 5" />
    </svg>
  );
}

export function ChevronRight({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" {...base}>
      <path d="M6 3l5 5-5 5" />
    </svg>
  );
}

export function Check({ size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2}>
      <path d="M4.5 12.5 10 18 19.5 6.5" />
    </svg>
  );
}
