export default function SectionHead({ no, eyebrow, title, lede, id, reveal = true }) {
  return (
    <header className="sec-head" {...(reveal ? { 'data-reveal': '' } : {})}>
      <div className="sec-head__rail" aria-hidden="true">
        <span className="sec-head__no">{no}</span>
        <span className="sec-head__rule" />
        <span className="sec-head__eyebrow">{eyebrow}</span>
      </div>
      <div className="sec-head__main">
        <h2 className="sec-title" id={id}>
          {title}
        </h2>
        <p className="sec-lede">{lede}</p>
      </div>
    </header>
  );
}
