import { useMemo, useState } from 'react';
import { ArrowDown, ArrowUp, ArrowUpDown, ChevronRight } from 'lucide-react';
import { ALBUMS, DECADES } from '../data/albums.js';
import CoverCanvas from './CoverCanvas.jsx';

const COLUMNS = [
  { key: 'catalog', label: 'Catalogue' },
  { key: 'title', label: 'Title' },
  { key: 'artist', label: 'Artist' },
  { key: 'year', label: 'Year' },
  { key: 'trackCount', label: 'Tracks' },
  { key: 'runtimeSecs', label: 'Runtime' },
];

const ACCESSORS = {
  catalog: (a) => a.catalog,
  title: (a) => a.title,
  artist: (a) => a.artist,
  year: (a) => a.year,
  trackCount: (a) => a.trackCount,
  runtimeSecs: (a) => a.runtimeSecs,
};

export default function ArchiveIndex({ onOpen }) {
  const [decade, setDecade] = useState('all');
  const [sortKey, setSortKey] = useState('year');
  const [sortDir, setSortDir] = useState('asc');

  const rows = useMemo(() => {
    const rule = DECADES.find((d) => d.key === decade) || DECADES[0];
    const list = ALBUMS.filter(rule.test);
    const get = ACCESSORS[sortKey];
    return [...list].sort((a, b) => {
      const va = get(a);
      const vb = get(b);
      let cmp;
      if (typeof va === 'number' && typeof vb === 'number') cmp = va - vb;
      else cmp = String(va).localeCompare(String(vb), 'en', { sensitivity: 'base' });
      if (cmp === 0) cmp = a.year - b.year;
      return sortDir === 'asc' ? cmp : -cmp;
    });
  }, [decade, sortKey, sortDir]);

  const onSort = (key) => {
    if (key === sortKey) setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'));
    else {
      setSortKey(key);
      setSortDir('asc');
    }
  };

  return (
    <section id="index" className="section index" aria-labelledby="index-title" data-section="index">
      <div className="wrap">
        <header className="section-head reveal">
          <p className="kicker">The catalogue</p>
          <h2 id="index-title" className="section-title">Twelve pressings, kept in print.</h2>
          <p className="section-lede">
            Every SPIN ARCHIVE release, from the first DAT master to this year&rsquo;s pressing. Filter by decade, sort any
            column, and open a row for the liner sheet, full tracklist and studio notes.
          </p>
        </header>

        <div className="index-bar reveal">
          <div className="chips" role="group" aria-label="Filter pressings by decade">
            {DECADES.map((d) => (
              <button
                key={d.key}
                type="button"
                className={`chip${decade === d.key ? ' is-on' : ''}`}
                aria-pressed={decade === d.key}
                data-decade={d.key}
                onClick={() => setDecade(d.key)}
              >
                {d.label}
              </button>
            ))}
          </div>
          <p className="index-count mono" aria-live="polite" data-count>
            {rows.length} {rows.length === 1 ? 'pressing' : 'pressings'}
          </p>
        </div>

        <div className="index-table-wrap reveal">
          <table className="index-table" data-index-table>
            <thead>
              <tr>
                <th className="col-thumb" scope="col">
                  <span className="sr-only">Cover</span>
                </th>
                {COLUMNS.map((col) => {
                  const active = sortKey === col.key;
                  const Icon = !active ? ArrowUpDown : sortDir === 'asc' ? ArrowUp : ArrowDown;
                  return (
                    <th
                      key={col.key}
                      scope="col"
                      className={`col-${col.key}`}
                      aria-sort={active ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                      data-col-head={col.key}
                    >
                      <button
                        type="button"
                        className={`th-sort${active ? ' is-sorted' : ''}`}
                        data-sort={col.key}
                        onClick={() => onSort(col.key)}
                        aria-label={`Sort by ${col.label}${active ? (sortDir === 'asc' ? ', currently ascending' : ', currently descending') : ''}`}
                      >
                        {col.label}
                        <Icon size={13} strokeWidth={1.6} aria-hidden="true" />
                      </button>
                    </th>
                  );
                })}
                <th className="col-chev" scope="col">
                  <span className="sr-only">Open</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((a) => (
                <tr key={a.id} className="index-row" data-cat={a.catalog}>
                  <td className="col-thumb">
                    <CoverCanvas album={a} px={64} className="index-thumb" label="" />
                  </td>
                  <td className="col-catalog mono">{a.catalog}</td>
                  <td className="col-title">
                    <button
                      type="button"
                      className="row-open"
                      data-row-open={a.catalog}
                      onClick={() => onOpen(a)}
                      aria-label={`Open liner sheet for ${a.title} by ${a.artist}`}
                    >
                      <span className="row-title">{a.title}</span>
                      <span className="row-artist">{a.artist}</span>
                    </button>
                  </td>
                  <td className="col-artist">{a.artist}</td>
                  <td className="col-year mono">{a.year}</td>
                  <td className="col-trackCount mono">{a.trackCount}</td>
                  <td className="col-runtimeSecs mono">{a.runtime}</td>
                  <td className="col-chev" aria-hidden="true">
                    <ChevronRight className="row-chev" size={16} strokeWidth={1.5} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
