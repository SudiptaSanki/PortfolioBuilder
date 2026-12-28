export default function SectionHead({ num, kicker, title, note }) {
  return (
    <div className="sec-head" data-reveal>
      <div className="sec-head__main">
        <p className="kicker">
          <span className="kicker__num">{num}</span> {kicker}
        </p>
        <h2 className="sec-title">{title}</h2>
      </div>
      {note ? <p className="sec-head__note">{note}</p> : null}
    </div>
  );
}
