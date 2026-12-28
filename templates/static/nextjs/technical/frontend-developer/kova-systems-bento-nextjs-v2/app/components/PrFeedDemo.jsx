'use client';

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, GitMerge, RotateCcw } from 'lucide-react';
import { PR_ROWS } from '../lib/data';
import { useReducedMotion } from './useReducedMotion';

const initialRows = () => PR_ROWS.map((r) => ({ id: r.id, status: 'open', passed: 0 }));

export default function PrFeedDemo() {
  const reduced = useReducedMotion();
  const [rows, setRows] = useState(initialRows);
  const [log, setLog] = useState([]);
  const [announce, setAnnounce] = useState('');
  const [listMinH, setListMinH] = useState(0);
  const timersRef = useRef([]);
  const reducedRef = useRef(reduced);
  const rowsRef = useRef(rows);
  const inflightRef = useRef(new Set());
  const stageRef = useRef(null);
  const listMinHRef = useRef(0);
  const flipTopsRef = useRef(new Map());
  const flipPendingRef = useRef(false);
  reducedRef.current = reduced;
  rowsRef.current = rows;

  const clearTimers = () => {
    timersRef.current.forEach((t) => clearTimeout(t));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const patchRow = useCallback((id, patch) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, ...patch } : r)));
  }, []);

  // FLIP: when a merged row leaves the queue, remaining rows are re-painted at their
  // old positions and glide up with a transform, so the reflow costs zero layout shift.
  useLayoutEffect(() => {
    if (!flipPendingRef.current) return;
    flipPendingRef.current = false;
    const prev = flipTopsRef.current;
    const items = [...document.querySelectorAll('.pr__item')];
    const moved = [];
    for (const el of items) {
      const old = prev.get(el.dataset.testid);
      if (old == null) continue;
      const now = el.getBoundingClientRect().top;
      if (Math.abs(old - now) > 1) {
        el.style.transition = 'none';
        el.style.transform = `translateY(${old - now}px)`;
        moved.push(el);
      }
    }
    if (moved.length) {
      void document.body.offsetHeight; // commit the inverted frame
      for (const el of moved) {
        el.style.transition = '';
        el.style.transform = '';
      }
    }
  }, [rows]);

  const merge = useCallback(
    (id) => {
      const meta = PR_ROWS.find((r) => r.id === id);
      if (!meta || inflightRef.current.has(id)) return;
      const cur = rowsRef.current.find((r) => r.id === id);
      if (!cur || cur.status !== 'open') return;
      inflightRef.current.add(id);
      patchRow(id, { status: 'running', passed: 0 });

      const reduce = reducedRef.current;
      const step = reduce ? 45 : 340;
      const hold = reduce ? 120 : 480;
      const push = (fn, ms) => timersRef.current.push(setTimeout(fn, ms));

      meta.checks.forEach((_, i) => {
        push(() => patchRow(id, { passed: i + 1 }), step * (i + 1));
      });

      const tChecks = step * meta.checks.length;
      push(() => {
        patchRow(id, { status: 'merged', passed: meta.checks.length });
        setLog((prev) => (prev.some((x) => x.id === id) ? prev : [...prev, meta]));
        setAnnounce(`Merged pull request ${meta.num}: ${meta.title}.`);
      }, tChecks + hold);

      push(() => {
        const stage = stageRef.current;
        const remaining = rowsRef.current.filter((r) => r.id !== id && r.status !== 'gone').length;
        if (stage && !listMinHRef.current) {
          const h = Math.ceil(stage.getBoundingClientRect().height);
          listMinHRef.current = h;
          setListMinH(h);
        }
        const tops = new Map();
        if (stage) stage.querySelectorAll('.pr__item').forEach((el) => tops.set(el.dataset.testid, el.getBoundingClientRect().top));
        flipTopsRef.current = tops;
        flipPendingRef.current = true;
        inflightRef.current.delete(id);
        patchRow(id, { status: 'gone' });
        if (remaining === 0) setAnnounce('Queue clear. All three pull requests merged.');
        else setAnnounce(`${remaining} pull ${remaining === 1 ? 'request' : 'requests'} still open.`);
      }, tChecks + hold + hold);
    },
    [patchRow]
  );

  const reset = useCallback(() => {
    clearTimers();
    inflightRef.current.clear();
    flipPendingRef.current = false;
    listMinHRef.current = 0;
    setListMinH(0);
    setRows(initialRows());
    setLog([]);
    setAnnounce('Queue restored. Three pull requests open.');
  }, []);

  const openCount = rows.filter((r) => r.status === 'open' || r.status === 'running').length;
  const visibleCount = rows.filter((r) => r.status !== 'gone').length;
  const mergedCount = log.length;
  const pristine = mergedCount === 0 && rows.every((r) => r.status === 'open' && r.passed === 0);

  return (
    <article
      className="bento-card pr"
      id="pr-demo"
      data-testid="pr-demo"
      data-open={openCount}
      data-merged={mergedCount}
      aria-labelledby="pr-title"
      tabIndex={-1}
      data-reveal
    >
      <header className="card-head">
        <div className="card-head__text">
          <h3 className="card-title" id="pr-title">
            Self-merging PR feed
          </h3>
          <p className="card-sub">Rivet. Approve one and the checks run in order.</p>
        </div>
        <div className="card-head__tools">
          <span className="pr__count mono" data-testid="pr-count" aria-live="off">
            {openCount === 1 ? '1 open' : `${openCount} open`}
          </span>
          <button
            type="button"
            className="icon-btn"
            onClick={reset}
            disabled={pristine}
            aria-label="Reset queue"
            data-testid="pr-reset"
          >
            <RotateCcw size={16} strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="pr__stage" ref={stageRef} style={listMinH ? { minHeight: listMinH } : undefined}>
        {visibleCount === 0 ? (
          <div className="pr__empty" data-testid="pr-empty">
            <span className="pr__empty-mark" aria-hidden="true">
              <Check size={22} strokeWidth={2.2} />
            </span>
            <p className="pr__empty-title">Queue clear.</p>
            <p className="pr__empty-note">All three merged. The main branch is quiet.</p>
            <button type="button" className="btn btn--ghost btn--sm btn--icon-left" onClick={reset} data-testid="pr-restore">
              <RotateCcw size={15} strokeWidth={1.75} aria-hidden="true" />
              <span>Restore queue</span>
            </button>
          </div>
        ) : (
          <ul className="pr__list">
            {PR_ROWS.map((r) => {
              const st = rows.find((x) => x.id === r.id) || { status: 'gone', passed: 0 };
              if (st.status === 'gone') return null;
              return (
                <li
                  key={r.id}
                  className={`pr__item is-${st.status}`}
                  data-testid={`pr-${r.num.slice(1)}`}
                  data-status={st.status}
                >
                  <div className="pr__collapse">
                    <div className="pr__row">
                      <div className="pr__main">
                        <p className="pr__title">
                          <span className="mono pr__num">{r.num}</span>
                          <span>{r.title}</span>
                        </p>
                        <p className="pr__branch mono">{r.branch}</p>
                        <ul className="pr__checks" aria-label={`Checks for ${r.num}`}>
                          {r.checks.map((c, i) => {
                            const passed = st.passed > i;
                            const running = st.status === 'running' && st.passed === i;
                            const state = passed ? 'passed' : running ? 'running' : 'queued';
                            return (
                              <li key={c} className={`check check--${state}`} data-state={state} data-testid={`check-${r.num.slice(1)}-${c}`}>
                                {passed ? (
                                  <Check size={11} strokeWidth={2.6} aria-hidden="true" />
                                ) : running ? (
                                  <i className="spinner" aria-hidden="true" />
                                ) : (
                                  <i className="check__dot" aria-hidden="true" />
                                )}
                                <span>{c}</span>
                                <span className="sr-only">: {state}</span>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                      <div className="pr__action">
                        {st.status === 'open' ? (
                          <button
                            type="button"
                            className="btn btn--solid btn--sm btn--icon-left pr__merge"
                            onClick={() => merge(r.id)}
                            data-testid={`merge-${r.num.slice(1)}`}
                            aria-label={`Approve and merge pull request ${r.num}: ${r.title}`}
                          >
                            <GitMerge size={15} strokeWidth={1.75} aria-hidden="true" />
                            <span>Approve &amp; merge</span>
                          </button>
                        ) : st.status === 'running' ? (
                          <span className="pr__flag pr__flag--busy">
                            <i className="spinner spinner--lg" aria-hidden="true" />
                            <span>Merging</span>
                          </span>
                        ) : (
                          <span className="pr__flag pr__flag--done">
                            <Check size={14} strokeWidth={2.4} aria-hidden="true" />
                            <span>Merged</span>
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <ul className={`pr__log${log.length ? '' : ' is-empty'}`} aria-label="Merged this session" data-testid="pr-log">
        {log.map((m) => (
          <li key={m.id}>
            <Check size={12} strokeWidth={2.4} aria-hidden="true" />
            <span className="mono pr__log-num">{m.num}</span>
            <span className="sr-only">{m.title}</span>
          </li>
        ))}
      </ul>

      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>
    </article>
  );
}
