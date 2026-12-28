import LoadCalculator from '../components/LoadCalculator.jsx';
import { PHOTOS } from '../lib/data';

export const metadata = {
  title: 'Training Lab',
  description: 'Strength and conditioning load calculator: set bodyweight, sessions and focus, get your working load, a six-week volume curve and a copyable brief.',
};

export default function TrainingLabPage() {
  return (
    <>
      <section className="page-banner page-banner--lab">
        <img
          className="page-banner__bg page-banner__bg--portrait"
          src={PHOTOS.labBanner}
          alt="Athlete curling a dumbbell under low gym light"
          width="1400"
          height="1400"
        />
        <div className="page-banner__scrim" aria-hidden="true" />
        <div className="page-banner__inner">
          <p className="kicker">TRAINING LAB</p>
          <h1 className="page-banner__title">LOAD LAB.</h1>
          <p className="page-banner__sub">Set your numbers. Get your week.</p>
        </div>
      </section>

      <LoadCalculator />
    </>
  );
}
