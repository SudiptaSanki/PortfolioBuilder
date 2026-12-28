'use client';
import { X } from 'lucide-react';
import { EVENTS, PRESS } from '../data/content.js';

const STATUS_CLASS = {
  'Seats open': 'open',
  Waitlist: 'waitlist',
  'Sold out': 'soldout',
};

// Pop-up calendar & press — anchored over the moka pot when it is clicked.
export default function CalendarPanel({ panelRef, onClose, onPickEvent }) {
  return (
    <section className="overlay-panel" data-overlay="calendar" aria-label="Pop-up calendar and press" ref={panelRef}>
      <div className="sheet-card">
        <div className="ov-scroll">
          <button type="button" className="ov-close" aria-label="Close calendar" data-overlay-close onClick={onClose}>
            <X size={18} strokeWidth={2} aria-hidden="true" />
          </button>
          <header className="ov-head">
            <p className="ov-kicker">Pop-up calendar &amp; press</p>
            <h2 className="ov-title">Where the counter travels next</h2>
            <p className="ov-lede">
              Winter and spring 2027. Pick a date and it carries straight into the reservation sheet — I answer every request myself.
            </p>
          </header>

          <div className="cal-grid">
            <section aria-label="Upcoming pop-ups">
              <ol className="ev-list">
                {EVENTS.map((ev) => (
                  <li className="ev-row" data-event={ev.id} key={ev.id}>
                    <div className="ev-date" aria-hidden="true">
                      <span className="ev-day">{ev.day}</span>
                      <span className="ev-mon">{ev.month} · {ev.weekday}</span>
                    </div>
                    <div className="ev-main">
                      <h3>{ev.title}</h3>
                      <p className="ev-meta">{ev.city} · {ev.venue}</p>
                      <p className="ev-note">{ev.note}</p>
                    </div>
                    <div className="ev-side">
                      <span className={`ev-status ev-status--${STATUS_CLASS[ev.status]}`}>{ev.status}</span>
                      {ev.status !== 'Sold out' && (
                        <button type="button" className="ev-go" data-event-go={ev.id} onClick={() => onPickEvent(ev)}>
                          {ev.status === 'Waitlist' ? 'Join waitlist' : 'Reserve'}
                        </button>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <aside className="cal-press" aria-label="In the press">
              <h3 className="press-h">In the press</h3>
              {PRESS.map((p) => (
                <blockquote key={p.source}>
                  <p>“{p.quote}”</p>
                  <cite>
                    {p.source} <span>· {p.year}</span>
                  </cite>
                </blockquote>
              ))}
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
