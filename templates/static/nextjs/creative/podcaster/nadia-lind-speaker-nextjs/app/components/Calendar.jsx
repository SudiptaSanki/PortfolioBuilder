import { CALENDAR, CALENDAR_NOTE } from '../lib/data';
import SectionHead from './SectionHead';

export default function Calendar({ onInquire }) {
  return (
    <section className="section cal-sec" id="calendar" data-testid="calendar">
      <div className="wrap">
        <SectionHead kicker="03 / 2027" script="On the road" caps="Upcoming calendar" note={CALENDAR_NOTE} />
        <ul className="cal" data-testid="cal-list">
          {CALENDAR.map((e, i) => (
            <li
              key={e.iso}
              className="cal-row"
              data-testid={`cal-row-${i}`}
              data-reveal
              style={{ '--d': `${i * 40}ms` }}
            >
              <span className="cal-row__date">
                <span className="cal-row__day">{e.day}</span>
                <span className="cal-row__mon">
                  {e.month} {e.year}
                  <span className="cal-row__wd"> · {e.weekday}</span>
                </span>
              </span>
              <span className="cal-row__event">{e.event}</span>
              <span className="cal-row__place">
                {e.city}, {e.country}
              </span>
              <span className="cal-row__what">{e.detail}</span>
              <span className="cal-row__status" data-status={e.status}>
                {e.status}
              </span>
            </li>
          ))}
        </ul>
        <p className="sec-foot" data-reveal>
          Planning a 2027 or 2028 date?{' '}
          <button type="button" className="link-btn" data-testid="calendar-invite" onClick={onInquire}>
            Invite Nadia to speak
          </button>
          .
        </p>
      </div>
    </section>
  );
}
