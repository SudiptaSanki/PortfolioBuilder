import { APPOINTMENTS, EDUCATION, CREDENTIALS, LAB, GRANTS, BRAND } from '../lib/data.js';

const yen = (n) => `¥${n.toLocaleString('en-US')}`;

export default function AppointmentsSection() {
  const total = GRANTS.reduce((s, g) => s + g.amount, 0);
  return (
    <section className="section section--appointments" id="appointments" data-nav-section aria-labelledby="appointments-title">
      <div className="wrap">
        <header className="section__head">
          <p className="section__kicker">Appointments, affiliation &amp; active grants</p>
          <h2 className="section__title" id="appointments-title">
            Where the lab sits, and what keeps it running
          </h2>
          <p className="section__lede">
            One chair, one photonics laboratory in Research Wing B, and four funded programmes running through 2029.
            Current openings and weekly hours are further down this page.
          </p>
        </header>

        <div className="appt-layout">
          <div className="appt-main">
            <h3 className="block-title">Appointments</h3>
            <ol className="appt-list">
              {APPOINTMENTS.map((a) => (
                <li key={a.period + a.role} className={`appt ${a.current ? 'is-current' : ''}`}>
                  <span className="appt__period">{a.period}</span>
                  <div className="appt__body">
                    <p className="appt__role">
                      {a.role}
                      {a.current && <span className="appt__now">current</span>}
                    </p>
                    <p className="appt__org">{a.org}</p>
                    <p className="appt__note">{a.note}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="appt-pair">
              <div>
                <h3 className="block-title">Education</h3>
                <ul className="edu-list">
                  {EDUCATION.map((e) => (
                    <li key={e.title}>
                      <span className="edu-list__period">{e.period}</span>
                      <div>
                        <b>{e.title}</b>
                        <p>{e.org}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="block-title">Service &amp; memberships</h3>
                <ul className="cred-list">
                  {CREDENTIALS.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          <aside className="appt-side">
            <div className="lab-card">
              <div className="lab-card__head">
                <div>
                  <h3 className="block-title block-title--tight">{LAB.name}</h3>
                  <p className="lab-card__sub">{LAB.subtitle}</p>
                </div>
                <span className="lab-card__chip">KIPS · Wing B</span>
              </div>
              <div className="lab-people">
                {LAB.people.map((p) => (
                  <div key={p.l}>
                    <b>{p.n}</b>
                    <span>{p.l}</span>
                  </div>
                ))}
              </div>
              <h4 className="lab-card__h">Facilities on site</h4>
              <ul className="lab-fac">
                {LAB.facilities.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
              <p className="lab-card__culture">{LAB.culture}</p>
              <p className="lab-card__addr">
                <span>Mail</span> {BRAND.address}
              </p>
            </div>

            <div className="grants">
              <div className="grants__head">
                <h3 className="block-title">Active grants</h3>
                <div className="grants__total">
                  <span>{GRANTS.length} awards · current value</span>
                  <b data-testid="grants-total">¥{(total / 1e6).toFixed(1)}M</b>
                </div>
              </div>
              <ul className="grant-list">
                {GRANTS.map((g) => (
                  <li key={g.title} className="grant">
                    <div className="grant__top">
                      <span className="grant__role">{g.role}</span>
                      <span className="grant__period">{g.period}</span>
                      <span className="grant__amount">{yen(g.amount)}</span>
                    </div>
                    <p className="grant__title">{g.title}</p>
                    <p className="grant__funder">{g.funder}</p>
                    <div className="grant__bar" aria-hidden="true">
                      <span style={{ width: `${g.remaining}%` }} />
                    </div>
                    <p className="grant__meta">
                      <span>{g.status}</span> · {g.remaining}% of award remaining
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
