import { EPISODES } from '../lib/data';
import SectionHead from './SectionHead';

export default function Episodes({ onOpen, onInquire }) {
  return (
    <section className="section episodes-sec" id="episodes" data-testid="episodes">
      <div className="wrap">
        <SectionHead
          num="01"
          kicker="Show index"
          title={
            <>
              The show <em>index</em>
            </>
          }
          note="Season 3, recorded in Glasgow between October and December 2026. Open any episode for chapters, a transcript excerpt and a 20-second preview."
        />
        <ul className="ep-list" data-testid="episode-list">
          {EPISODES.map((ep, i) => (
            <li key={ep.id} data-reveal style={{ '--d': `${i * 45}ms` }}>
              <button
                type="button"
                className="ep-row"
                data-testid={`ep-row-${i}`}
                onClick={() => onOpen(ep.id)}
                aria-haspopup="dialog"
                aria-label={`Episode ${ep.no}: ${ep.title}, with ${ep.guest}, ${ep.minutes} minutes. Open show notes.`}
              >
                <span className="ep-row__sweep" aria-hidden="true" />
                <span className="ep-row__idx">EP {ep.no}</span>
                <span className="ep-row__main">
                  <span className="ep-row__title">{ep.title}</span>
                  <span className="ep-row__guest">
                    {ep.guest} <i aria-hidden="true">/</i> {ep.role}
                  </span>
                </span>
                <span className="ep-row__meta">
                  <span>{ep.minutes} min</span>
                  <span>{ep.tag}</span>
                  <span>{ep.dateShort}</span>
                </span>
                <span className="ep-row__plus" aria-hidden="true">
                  +
                </span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sec-foot" data-reveal>
          Every episode has a full transcript and show notes. To propose a guest for Season 4,{' '}
          <button type="button" className="link-btn" data-testid="episodes-inquire" onClick={onInquire}>
            send us a note
          </button>
          .
        </p>
      </div>
    </section>
  );
}
