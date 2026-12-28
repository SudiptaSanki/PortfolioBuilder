export function Mark() {
  return (
    <svg className="mark" viewBox="0 0 44 44" width="34" height="34" aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="42" height="42" rx="9" fill="#0F1418" stroke="rgba(163,230,53,.55)" strokeWidth="1.4" />
      <path d="M9 33 22 10l13 23" fill="none" stroke="#A3E635" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M15.5 33 22 21.5 28.5 33" fill="none" stroke="#F1F5F9" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="22" cy="10" r="2.1" fill="#A3E635" />
    </svg>
  );
}

export function ArrowDown({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M12 4v16M5.5 13.5 12 20l6.5-6.5" />
    </svg>
  );
}

export function ArrowRight({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M4 12h16M13.5 5.5 20 12l-6.5 6.5" />
    </svg>
  );
}

export function ArrowLeft({ size = 16 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M20 12H4M10.5 5.5 4 12l6.5 6.5" />
    </svg>
  );
}

export function ArrowUpRight({ size = 15 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M7 17 17 7M8.5 7H17v8.5" />
    </svg>
  );
}

export function Close({ size = 18 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true" focusable="false">
      <path d="M5 5l14 14M19 5 5 19" />
    </svg>
  );
}
