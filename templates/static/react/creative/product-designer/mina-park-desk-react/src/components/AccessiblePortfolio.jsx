import { PROJECTS, PERSON, SHEETS, TOOLS } from '../data/portfolio.js';

// Full semantic mirror of the 3D desk: every project, sheet, tool and contact link as
// plain HTML. Visually hidden (sr-only) while WebGL runs; rendered as the page itself
// when WebGL is unavailable.
export default function AccessiblePortfolio({ mode = 'sr' }) {
  const isPage = mode === 'page';
  return (
    <main
      id="accessible-portfolio"
      className={isPage ? 'ap ap--page' : 'ap sr-only'}
      aria-label="Mina Park portfolio — full text version"
    >
      <header className="ap-head">
        <p className="ap-kicker">Mina Park · {PERSON.handle} · {PERSON.role}</p>
        <h1 className="ap-title">Mina Park builds ML products, developer tools and WebGL interfaces.</h1>
        <p className="ap-bio">{PERSON.bio}</p>
        <p className="ap-contact">
          <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> · {PERSON.availability} · {PERSON.hours}
        </p>
        {isPage && (
          <p className="ap-note">
            The 3D desk needs WebGL, which this browser has switched off. Here is the same portfolio as a
            plain, readable page — every project, sheet and link is below.
          </p>
        )}
        {isPage && (
          <nav className="ap-toc" aria-label="On this page">
            <a href="#ap-work">Work</a>
            <a href="#ap-experience">Experience</a>
            <a href="#ap-community">Community</a>
            <a href="#ap-study">Study &amp; certificates</a>
            <a href="#ap-tools">Tools</a>
            <a href="#ap-contact">Contact</a>
          </nav>
        )}
      </header>

      <section className="ap-sec" aria-labelledby="ap-work">
        <h2 id="ap-work">Work — six shipped projects</h2>
        {PROJECTS.map((p) => (
          <article key={p.id} className="ap-project" data-ap-project={p.id}>
            <h3>
              {p.name} <span>({p.category}, {p.year}, {p.role})</span>
            </h3>
            <p>{p.tagline}</p>
            <ul className="ap-metrics">
              {p.metrics.map((m) => (
                <li key={m.label}><strong>{m.value}</strong> — {m.label}</li>
              ))}
            </ul>
            <p><strong>The problem:</strong> {p.problem}</p>
            <p><strong>What shipped:</strong></p>
            <ul>
              {p.built.map((b) => <li key={b.slice(0, 24)}>{b}</li>)}
            </ul>
            <p><strong>Deliverables:</strong> {p.deliverables.join('; ')}</p>
            <p><strong>Stack:</strong> {p.stack.join(', ')}</p>
          </article>
        ))}
      </section>

      <section className="ap-sec" aria-labelledby="ap-experience">
        <h2 id="ap-experience">Experience</h2>
        {SHEETS[0].entries.map((e) => (
          <article key={e.title} className="ap-entry">
            <h3>{e.title} — {e.org} <span>({e.when})</span></h3>
            <ul>{e.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="ap-sec" aria-labelledby="ap-community">
        <h2 id="ap-community">Community</h2>
        {SHEETS[1].entries.map((e) => (
          <article key={e.title} className="ap-entry">
            <h3>{e.title} — {e.org} {e.when ? <span>({e.when})</span> : null}</h3>
            <ul>{e.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="ap-sec" aria-labelledby="ap-study">
        <h2 id="ap-study">Study &amp; certificates</h2>
        {SHEETS[2].entries.map((e) => (
          <article key={e.title} className="ap-entry">
            <h3>{e.title} — {e.org} <span>({e.when})</span></h3>
            <ul>{e.lines.map((l) => <li key={l}>{l}</li>)}</ul>
          </article>
        ))}
      </section>

      <section className="ap-sec" aria-labelledby="ap-tools">
        <h2 id="ap-tools">Tools</h2>
        <dl className="ap-tools">
          {TOOLS.map((t) => (
            <div key={t.label}>
              <dt>{t.label}</dt>
              <dd><strong>{t.items.join(' · ')}</strong> — {t.detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="ap-sec" aria-labelledby="ap-contact">
        <h2 id="ap-contact">Contact</h2>
        <p>
          Email: <a href={`mailto:${PERSON.email}`}>{PERSON.email}</a> · Badge {PERSON.badgeId} · {PERSON.handle}
        </p>
        <ul className="ap-links">
          {PERSON.socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">{s.label} — {s.handle}</a>
            </li>
          ))}
        </ul>
        <p>{PERSON.availability}. {PERSON.hours}. A printable résumé can be opened from the phone screen or the Personal File card on the desk.</p>
      </section>
    </main>
  );
}
