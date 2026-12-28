import ProgramsShowcase from '../components/ProgramsShowcase.jsx';
import { PHOTOS } from '../lib/data';

export const metadata = {
  title: 'Programs',
  description: 'Six strength, conditioning, mobility and recovery tracks. Flip any card for the specs.',
};

export default function ProgramsPage() {
  return (
    <>
      <section className="page-banner page-banner--programs">
        <img
          className="page-banner__bg"
          src={PHOTOS.programsBanner}
          alt="Hands gripping a loaded barbell on a gym floor"
          width="1800"
          height="1200"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="page-banner__inner">
          <p className="kicker">PROGRAMS</p>
          <h1 className="page-banner__title">SIX WAYS IN.</h1>
          <p className="page-banner__sub">Pick a track. Flip it.</p>
        </div>
      </section>

      <ProgramsShowcase />
    </>
  );
}
