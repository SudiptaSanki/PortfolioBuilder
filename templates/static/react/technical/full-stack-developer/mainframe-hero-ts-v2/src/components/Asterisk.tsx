interface Props {
  className?: string;
}

/** The Mainframe® six-spoke asterisk — the same mark used in the favicon. */
export default function Asterisk({ className = '' }: Props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 2.6v18.8M4.1 7.3l15.8 9.4M19.9 7.3L4.1 16.7"
        stroke="currentColor"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
