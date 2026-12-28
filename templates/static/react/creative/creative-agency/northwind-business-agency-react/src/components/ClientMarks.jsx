// Typographic client wordmarks drawn in-house (no third-party logo assets).
export default function ClientLogo({ id }) {
  switch (id) {
    case 'ledgerbird':
      return (
        <span className="clogo clogo--ledgerbird" aria-label="Ledgerbird">
          <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
            <circle cx="14" cy="14" r="10.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
            <path d="M8.5 15.5c3.5-5.5 8-6.5 11.5-4.5-2 4.5-6.5 6.5-11.5 4.5Z" fill="currentColor" />
          </svg>
          <span className="clogo__word">ledgerbird</span>
        </span>
      );
    case 'halden':
      return (
        <span className="clogo clogo--halden" aria-label="Halden Cloud">
          <span className="clogo__word">HALDEN</span>
          <span className="clogo__sub">CLOUD</span>
        </span>
      );
    case 'verta':
      return (
        <span className="clogo clogo--verta" aria-label="Verta Supply">
          <span className="clogo__word">Verta</span>
          <span className="clogo__sub">SUPPLY CO.</span>
        </span>
      );
    case 'nordform':
      return (
        <span className="clogo clogo--nordform" aria-label="Nordform">
          <span className="clogo__word">NORD</span>
          <span className="clogo__word clogo__word--out">FORM</span>
        </span>
      );
    case 'klinik':
      return (
        <span className="clogo clogo--klinik" aria-label="Klinik OS">
          <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
            <path d="M12 4v16M4 12h16" fill="none" stroke="currentColor" strokeWidth="3.2" strokeLinecap="round" />
          </svg>
          <span className="clogo__word">klinik</span>
          <span className="clogo__sub">OS</span>
        </span>
      );
    case 'tern':
    default:
      return (
        <span className="clogo clogo--tern" aria-label="Tern Energy">
          <svg viewBox="0 0 28 28" width="22" height="22" aria-hidden="true">
            <path d="M4 19 14 6l10 13M9.5 14 14 8.5 18.5 14" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span className="clogo__word">TERN</span>
          <span className="clogo__sub">ENERGY</span>
        </span>
      );
  }
}
