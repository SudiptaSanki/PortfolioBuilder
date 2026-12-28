'use client';

import { useEffect, useRef, useState } from 'react';

const BOOT_LINES = [
  ['SYS', 'booting elena.vance / portfolio kernel'],
  ['CFG', 'staff · principal · remote or london'],
  ['OK', 'profile, timeline, 4 case studies mounted'],
];

export default function Preloader({ reduced, onDone }) {
  const [phase, setPhase] = useState('boot');
  const [gone, setGone] = useState(false);
  const doneRef = useRef(onDone);
  doneRef.current = onDone;

  useEffect(() => {
    if (reduced) {
      setGone(true);
      doneRef.current?.();
      return undefined;
    }

    const html = document.documentElement;
    const prevOverflow = html.style.overflow;
    html.style.overflow = 'hidden';

    const wipe = window.setTimeout(() => setPhase('wipe'), 430);
    const finish = window.setTimeout(() => {
      setGone(true);
      html.style.overflow = prevOverflow;
      doneRef.current?.();
    }, 980);

    return () => {
      window.clearTimeout(wipe);
      window.clearTimeout(finish);
      html.style.overflow = prevOverflow;
    };
  }, [reduced]);

  if (gone) return null;

  return (
    <div
      className={`preloader${phase === 'wipe' ? ' is-wiping' : ''}`}
      data-testid="preloader"
      role="status"
      aria-label="Loading Elena Vance portfolio"
    >
      <div className="preloader__panel preloader__panel--top" aria-hidden="true" />
      <div className="preloader__panel preloader__panel--bottom" aria-hidden="true" />
      <div className="preloader__content" aria-hidden="true">
        <div className="preloader__top">
          <span>ELENA.VANCE // SYS_INIT</span>
          <span>EDITION 04 · 2026</span>
        </div>
        <div className="preloader__mid">
          <p className="preloader__title">
            SYSTEMS <span>ONLINE</span>
          </p>
          <ul className="preloader__lines">
            {BOOT_LINES.map(([k, text], i) => (
              <li key={k} style={{ '--d': `${i * 95}ms` }}>
                <span>[{k}]</span> {text}
              </li>
            ))}
          </ul>
        </div>
        <div className="preloader__foot">
          <span>INITIALISING TOPOLOGY</span>
          <span className="preloader__track">
            <i />
          </span>
          <span>100%</span>
        </div>
      </div>
    </div>
  );
}
