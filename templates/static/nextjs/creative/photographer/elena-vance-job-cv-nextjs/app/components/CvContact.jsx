'use client';

import { useEffect, useRef, useState } from 'react';
import { LOOKING_FOR, PROFILE } from '../lib/data';
import { copyText } from '../lib/clipboard';
import { ArrowUpRight, CheckIcon, CopyIcon, DocIcon, MailIcon } from './Icons';
import SectionHead from './SectionHead';

export default function CvContact({ onOpenCv, onOpenContact }) {
  const [copied, setCopied] = useState(false);
  const timer = useRef(0);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(PROFILE.email);
    if (!ok) return;
    setCopied(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="section section--cv" id="cv-contact" aria-labelledby="cv-title">
      <div className="section__inner">
        <SectionHead
          no="05"
          eyebrow="CV & RECRUITER CONTACT"
          id="cv-title"
          title="Take the one-page CV. Or skip to the conversation."
          lede="Two ways in for hiring managers and recruiters: a clean A4 sheet you can print or save as PDF, and a direct line that reaches Elena — not a portal."
        />

        <div className="cv-cards">
          <article className="cv-card" data-testid="cv-card" data-reveal>
            <div className="cv-card__top">
              <span className="cv-card__icon" aria-hidden="true">
                <DocIcon />
              </span>
              <span className="cv-card__code">DOC-01 / PRINTABLE</span>
            </div>
            <h3 className="cv-card__title">Printable CV Sheet</h3>
            <p className="cv-card__text">
              A clean, ATS-friendly record of roles, measured impact, skills, education and patents.
              Opens in a full-screen sheet — print or save as PDF straight from there.
            </p>
            <ul className="cv-card__meta">
              <li>
                <span>Format</span>
                <strong>A4 · dark ink on white</strong>
              </li>
              <li>
                <span>Includes</span>
                <strong>4 roles · 3 patents · 5 certifications</strong>
              </li>
              <li>
                <span>Updated</span>
                <strong>{PROFILE.updated}</strong>
              </li>
            </ul>
            <button
              type="button"
              className="btn btn--primary btn--lg cv-card__btn"
              onClick={onOpenCv}
              data-testid="open-cv"
            >
              <span>Open CV Sheet</span>
              <ArrowUpRight />
            </button>
          </article>

          <article className="cv-card cv-card--contact" data-testid="contact-card" data-reveal style={{ '--d': '80ms' }}>
            <div className="cv-card__top">
              <span className="cv-card__icon" aria-hidden="true">
                <MailIcon />
              </span>
              <span className="cv-card__code">DOC-02 / DIRECT</span>
            </div>
            <h3 className="cv-card__title">Recruiter Direct</h3>
            <p className="cv-card__text">
              Hiring for a Staff or Principal systems role? Send the brief. Elena replies within one
              business day — and says no quickly when it is not a fit.
            </p>
            <div className="cv-card__direct">
              <div className="cv-card__mailrow">
                <a className="cv-card__mail" href={`mailto:${PROFILE.email}`}>
                  {PROFILE.email}
                </a>
                <button type="button" className="copy-btn" onClick={onCopy} data-testid="copy-email">
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>
              <ul className="cv-card__looking">
                {LOOKING_FOR.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <button
              type="button"
              className="btn btn--ghost btn--lg cv-card__btn"
              onClick={onOpenContact}
              data-testid="open-contact"
            >
              <span>Contact for Roles</span>
              <ArrowUpRight />
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}
