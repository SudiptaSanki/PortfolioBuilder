import { ArrowUpRight, ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { NAV, PROFILE } from '../data/content.js';

/* Crisp white corner index card:
   name + 1-line role, expandable nav index, availability status, ongoing-project count,
   and an email button that opens the contact modal. */
export default function IndexCard({ open, onToggle, onNav, onEmail, ongoingCount }) {
  return (
    <aside className={`index-card ${open ? 'is-open' : 'is-collapsed'}`} aria-label="Taro Vektor index card">
      <div className="card-head">
        <div className="card-id">
          <p className="card-name">{PROFILE.name}</p>
          <p className="card-role">{PROFILE.role}</p>
        </div>
        <button
          type="button"
          className="card-toggle"
          aria-expanded={open}
          aria-controls="card-nav"
          onClick={onToggle}
        >
          <span>{open ? 'COLLAPSE' : 'EXPAND'}</span>
          {open ? (
            <ChevronUp size={13} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <ChevronDown size={13} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="card-nav"
        className="card-nav-wrap"
        aria-hidden={open ? undefined : 'true'}
        {...(open ? {} : { inert: '' })}
      >
        <nav className="card-nav-inner" aria-label="Primary">
          <ul className="card-nav">
            {NAV.map((item) => (
              <li key={item.id} className="card-nav-item">
                <button
                  type="button"
                  className="card-link"
                  data-nav={item.id}
                  onClick={() => onNav(item.action)}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="card-link__arrow" size={13} strokeWidth={1.5} aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="card-foot">
        <div className="card-count" aria-label={`${ongoingCount} ongoing projects`}>
          <span className="count-badge" aria-hidden="true">{ongoingCount}</span>
          <span className="count-label" aria-hidden="true">ONGOING PROJECTS</span>
        </div>
        <div className="card-commission">
          <p className="avail">
            <span className="avail-dot" aria-hidden="true" />
            <span>{PROFILE.availability}</span>
          </p>
          <button type="button" className="email-btn" onClick={onEmail}>
            <span>{PROFILE.email.toUpperCase()}</span>
            <Mail size={13} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </div>
    </aside>
  );
}
