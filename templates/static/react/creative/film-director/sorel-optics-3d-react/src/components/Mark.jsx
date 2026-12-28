export default function Mark({ size = 24 }) {
  return (
    <svg
      className="mark"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="12" cy="12" r="9.3" stroke="currentColor" strokeWidth="1.35" />
      <path d="M12 6.4 16.85 9.2v5.6L12 17.6l-4.85-2.8V9.2L12 6.4Z" stroke="currentColor" strokeWidth="1.15" />
      <path d="M12 6.4V2.9M16.85 9.2l3-1.75M16.85 14.8l3 1.75M12 17.6v3.5M7.15 14.8l-3 1.75M7.15 9.2l-3-1.75" stroke="currentColor" strokeWidth="1" opacity=".7" />
      <circle cx="12" cy="12" r="1.55" fill="currentColor" />
    </svg>
  );
}
