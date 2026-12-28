import { TALKS } from '../lib/data';
import SectionHead from './SectionHead';

export default function Talks({ onOpen, onInquire }) {
  return (
    <section className="section talks-sec" id="talks" data-testid="talks">
      <div className="wrap">
        <SectionHead
          kicker="02 / Six talks"
          script="On stage"
          caps="Talks & keynotes"
          note="Every talk is written for the room it is in. Each abstract below is a starting point; the final hour is shaped with the host in the weeks before."
        />
        <ul className="talks" data-testid="talks-list">
          {TALKS.map((t, i) => (
            <li key={t.id} data-reveal style={{ '--d': `${i * 45}ms` }}>
              <button
                type="button"
                className="talk-row"
                data-testid={`talk-row-${i}`}
                onClick={() => onOpen(t.id)}
                aria-haspopup="dialog"
                aria-label={`${t.title}, ${t.format}, ${t.minutes} minutes. Open abstract and stage rider.`}
              >
                <span className="talk-row__idx">{t.index}</span>
                <span className="talk-row__main">
                  <span className="talk-row__title">{t.title}</span>
                  <span className="talk-row__blurb">{t.blurb}</span>
                </span>
                <span className="talk-row__meta">
                  <span>{t.format}</span>
                  <span>{t.minutes} min</span>
                  <span>{t.category}</span>
                </span>
                <span className="talk-row__plus" aria-hidden="true">
                  +
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sec-foot" data-reveal>
          Each abstract includes length, audience and the stage rider. For a talk that is not on this list, or a mix of
          two, <button type="button" className="link-btn" data-testid="talks-inquire" onClick={onInquire}>start a speaking inquiry</button>.
        </p>
      </div>
    </section>
  );
}
