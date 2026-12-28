import { ChevronDown, ChevronUp, Mail } from 'lucide-react';
import { NAV, PROFILE } from '../data/content.js';

/* Paper-white corner index card.
   Shows the name and role, a collapsible list of the five page sections with a live
   active state, and a direct link to the contact section. */
export default function IndexCard({ open, onToggle, active, onNav }) {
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
          aria-controls="card-body"
          onClick={onToggle}
        >
          <span>{open ? 'Hide' : 'Index'}</span>
          {open ? (
            <ChevronUp size={15} strokeWidth={1.75} aria-hidden="true" />
          ) : (
            <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
          )}
        </button>
      </div>

      <div
        id="card-body"
        className="card-body"
        aria-hidden={open ? undefined : 'true'}
        {...(open ? {} : { inert: '' })}
      >
        <div className="card-body__inner">
          <nav aria-label="Sections">
            <ul className="card-nav">
              {NAV.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="card-link"
                    data-nav={item.id}
                    aria-current={active === item.id ? 'true' : undefined}
                    onClick={(e) => onNav(item.id, e)}
                  >
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="card-foot">
            <a href="#contact" className="card-email" onClick={(e) => onNav('contact', e)}>
              <span>{PROFILE.email}</span>
              <Mail size={14} strokeWidth={1.75} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </aside>
  );
}
