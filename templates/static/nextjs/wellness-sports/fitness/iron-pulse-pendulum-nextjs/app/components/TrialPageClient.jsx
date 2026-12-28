'use client';

import { useCallback, useRef } from 'react';
import { PHOTOS } from '../lib/data';
import TrialDialog from './TrialDialog.jsx';
import FaqAccordion from './FaqAccordion.jsx';
import GymTimer from './GymTimer.jsx';

export default function TrialPageClient() {
  const dialogRef = useRef(null);
  const openBooking = useCallback(() => {
    dialogRef.current?.open();
  }, []);

  return (
    <>
      <section className="page-banner page-banner--trial">
        <img
          className="page-banner__bg"
          src={PHOTOS.trialBanner}
          alt="Empty dark gym floor with a loaded barbell"
          width="1800"
          height="1200"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="page-banner__inner page-banner__inner--row">
          <div>
            <p className="kicker">FREE WEEK</p>
            <h1 className="page-banner__title">SEVEN DAYS.<br />ON US.</h1>
            <p className="page-banner__sub">All six programs. No card.</p>
          </div>
          <button
            type="button"
            className="btn btn--solid btn--lg"
            onClick={openBooking}
            data-testid="open-booking"
          >
            Book free week
          </button>
        </div>
      </section>

      <section className="trial" aria-label="Trial details">
        <div className="trial__grid">
          <div className="trial__faq">
            <p className="kicker">QUICK ANSWERS</p>
            <FaqAccordion />
          </div>
          <GymTimer />
        </div>
      </section>

      <TrialDialog ref={dialogRef} />
    </>
  );
}
