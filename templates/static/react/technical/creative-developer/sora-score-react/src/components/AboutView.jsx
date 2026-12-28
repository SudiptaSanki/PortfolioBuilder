import React from 'react';
import { STUDIO } from '../data/projects.js';

export default function AboutView() {
  return (
    <div className="about-view" data-testid="about-view">
      <div className="panel-cap mono">
        <span>ABOUT — THREE LINES</span>
        <span className="panel-cap-hint">{STUDIO.location}</span>
      </div>

      <div className="about-bio">
        {STUDIO.bio.map((line, i) => (
          <p key={i} className="about-line" style={{ '--d': i }}>
            {line}
          </p>
        ))}
      </div>

      <div className="about-foot">
        <div className="about-col">
          <span className="mono cap">DISCIPLINES</span>
          <p className="mono small">{STUDIO.disciplines.join(' / ')}</p>
        </div>
        <div className="about-col">
          <span className="mono cap">PRACTICE</span>
          <p className="mono small">Independent since 2022 · Selected work 2019—2026</p>
        </div>
        <div className="about-col">
          <span className="mono cap">ELSEWHERE</span>
          <p className="mono small about-links">
            {STUDIO.links.map((l, i) => (
              <React.Fragment key={l.label}>
                {i > 0 && <span className="about-sep"> / </span>}
                <a
                  href={l.href}
                  target={l.href.startsWith('mailto:') ? undefined : '_blank'}
                  rel={l.href.startsWith('mailto:') ? undefined : 'noreferrer'}
                >
                  {l.label}
                </a>
              </React.Fragment>
            ))}
          </p>
        </div>
      </div>
    </div>
  );
}
