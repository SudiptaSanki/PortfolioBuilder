// Kova Systems logomark — a rounded square with one notch cut from its corner,
// echoing the raised tab of the top frame. Uses currentColor so it inherits the wordmark tone.
export default function NotchMark({ size = 17, className = '' }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 18 18"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M2.6 2.6h7.1v3.9h5.7v8.9H2.6V2.6Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
    </svg>
  );
}
