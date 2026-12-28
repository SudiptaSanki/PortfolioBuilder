export default function SectionHead({ kicker, script, caps, note }) {
  return (
    <div className="sec-head" data-reveal>
      <div className="sec-head__main">
        <p className="kicker">{kicker}</p>
        <h2 className="sec-title">
          <em className="sec-title__script">{script}</em>
          <span className="sec-title__caps">{caps}</span>
        </h2>
      </div>
      {note ? <p className="sec-head__note">{note}</p> : null}
    </div>
  );
}
