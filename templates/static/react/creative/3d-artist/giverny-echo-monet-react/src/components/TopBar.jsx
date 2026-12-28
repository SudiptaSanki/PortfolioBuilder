import React, { useEffect, useState } from 'react';
import { TIME_ORDER, TIMES } from '../data/content.js';

export function LilyMark() {
  return (
    <svg className="brand-mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <path
        d="M16 17.2C13.2 13.1 11 10.3 7 8.8c2.1 4.6 4.2 7.9 9 9.2Z"
        fill="currentColor"
        opacity="0.88"
      />
      <path
        d="M16 17.2c2.8-4.1 5-6.9 9-8.4-2.1 4.6-4.2 7.9-9 9.2Z"
        fill="currentColor"
        opacity="0.88"
      />
      <path
        d="M16 17.7c-1-4.3-1.1-7.8.5-11.9 1.8 4 2.2 7.4.3 11.8Z"
        fill="var(--rose)"
      />
      <path
        d="M7.4 22.4c3.1 2.2 6 2.2 8.6.2 2.7 2 5.6 2 8.7-.2"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path
        d="M10.4 26c2.3 1.3 4.5 1.3 6.2.2 1.9 1.1 4 1.1 6.1-.2"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
    </svg>
  );
}

export default function TopBar({ time, onTime }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 28);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <header className={`topbar${scrolled ? ' is-scrolled' : ''}`}>
      <a className="brand" href="#top" aria-label="Giverny Echo — back to the top">
        <LilyMark />
        <span className="brand-name">
          Giverny <em>Echo</em>
        </span>
      </a>

      <div className="topbar-right">
        <div className="time-pill" role="group" aria-label="Hour of the pond">
          {TIME_ORDER.map((key) => (
            <button
              key={key}
              type="button"
              className={`time-btn${time === key ? ' is-active' : ''}`}
              aria-pressed={time === key}
              onClick={() => onTime(key)}
            >
              {TIMES[key].label}
            </button>
          ))}
        </div>
        <a className="top-works" href="#works">
          Works
        </a>
      </div>
    </header>
  );
}
