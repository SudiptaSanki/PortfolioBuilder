'use client';

import { useMemo, useState } from 'react';
import { PUBLICATIONS, TOPICS } from '../lib/data.js';
import PublicationDialog from './PublicationDialog.jsx';

const YEARS = ['All', ...Array.from(new Set(PUBLICATIONS.map((p) => p.year))).sort((a, b) => b - a)];
const slug = (s) => s.toLowerCase().replace(/\s+/g, '-');

export default function PublicationsTable() {
  const [year, setYear] = useState('All');
  const [topic, setTopic] = useState('All topics');
  const [selected, setSelected] = useState(null);

  const filtered = useMemo(
    () =>
      PUBLICATIONS.filter((p) => (year === 'All' || p.year === Number(year)) && (topic === 'All topics' || p.topic === topic)).sort(
        (a, b) => b.year - a.year
      ),
    [year, topic]
  );

  const clear = () => {
    setYear('All');
    setTopic('All topics');
  };

  return (
    <section className="section section--pubs" id="publications" data-nav-section aria-labelledby="pubs-title">
      <div className="wrap">
        <header className="section__head">
          <p className="section__kicker">Selected publications</p>
          <h2 className="section__title" id="pubs-title">
            Twelve papers that trace the lab’s line of work
          </h2>
          <p className="section__lede">
            Filter by year or topic. Open any row for the abstract and a copy-ready BibTeX entry.
          </p>
        </header>

        <div className="pub-toolbar">
          <div className="filter-group" role="group" aria-label="Filter publications by year">
            <span className="filter-label">Year</span>
            <div className="filter-row">
              {YEARS.map((y) => (
                <button
                  key={y}
                  type="button"
                  className={`chip ${year === String(y) ? 'is-active' : ''}`}
                  aria-pressed={year === String(y)}
                  onClick={() => setYear(String(y))}
                  data-testid={`year-${y}`}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
          <div className="filter-group" role="group" aria-label="Filter publications by topic">
            <span className="filter-label">Topic</span>
            <div className="filter-row">
              {TOPICS.map((t) => (
                <button
                  key={t}
                  type="button"
                  className={`chip ${topic === t ? 'is-active' : ''}`}
                  aria-pressed={topic === t}
                  onClick={() => setTopic(t)}
                  data-testid={`topic-${slug(t)}`}
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </div>

        <p className="pub-count" role="status" aria-live="polite" data-testid="pub-count">
          Showing <b>{filtered.length}</b> of {PUBLICATIONS.length} publications
        </p>

        {filtered.length === 0 ? (
          <div className="pub-empty" data-testid="pub-empty">
            <p>No papers match that year and topic together.</p>
            <button type="button" className="btn btn--small btn--ghost" onClick={clear} data-testid="pub-clear">
              Clear filters
            </button>
          </div>
        ) : (
          <div className="pub-table-wrap">
            <table className="pub-table" data-testid="pub-table">
              <thead>
                <tr>
                  <th scope="col">Year</th>
                  <th scope="col">Title &amp; authors</th>
                  <th scope="col">Journal</th>
                  <th scope="col">Topic</th>
                  <th scope="col">
                    <span className="sr-only">Abstract</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((p) => (
                  <tr key={p.id} data-testid={`pub-row-${p.id}`} data-year={p.year} data-topic={p.topic}>
                    <td className="pub-table__year" data-label="Year">{p.year}</td>
                    <td className="pub-table__main" data-label="Title">
                      <b>{p.title}</b>
                      <span className="pub-table__authors">{p.authors}</span>
                    </td>
                    <td className="pub-table__venue" data-label="Journal">
                      <i>{p.venue}</i> <b>{p.vol}</b>, {p.pages}
                    </td>
                    <td className="pub-table__topic" data-label="Topic">
                      <span className="topic-tag">{p.topic}</span>
                    </td>
                    <td className="pub-table__act">
                      <button
                        type="button"
                        className="pub-open"
                        onClick={() => setSelected(p)}
                        aria-label={`Open abstract and BibTeX for ${p.title}`}
                        data-testid={`pub-open-${p.id}`}
                      >
                        Abstract <span aria-hidden="true">↗</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        <p className="pub-foot">
          Full publication list (64 papers, h-index 31) and Google Scholar profile available on request —{' '}
          <a href="mailto:k.morimoto@kips-photonics.example">k.morimoto@kips-photonics.example</a>
        </p>
      </div>

      <PublicationDialog pub={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
