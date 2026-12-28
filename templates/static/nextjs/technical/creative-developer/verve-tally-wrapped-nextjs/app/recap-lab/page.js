import RecapLab from '../components/RecapLab.jsx';
import { CtaBand } from '../components/CtaBand.jsx';

export const metadata = {
  title: 'Year-End Impact & Velocity Lab',
  description:
    'Play with a year you already have: four sliders, wrap format, launch window and stage lighting drive estimated reach, peak shares per day, an impact index and a live share-velocity curve. Send the brief straight to a kickoff.',
};

export default function RecapLabPage() {
  return (
    <>
      <section className="pagehead pagehead--slim pagehead--lab" aria-labelledby="labpage-title">
        <div className="pagehead__inner">
          <p className="pagehead__kicker">Play before you brief</p>
          <h1 id="labpage-title" className="pagehead__h1">Year-End Impact &amp; Velocity Lab</h1>
          <p className="pagehead__sub">
            Four sliders, a format, a launch window and four lighting presets. Everything recalculates as you move.
          </p>
        </div>
      </section>
      <RecapLab />
      <CtaBand
        title="Happy with the numbers? Hold a kickoff."
        copy="Send the brief from the lab, or book a 30-minute call and we will pressure-test the plan against your real data."
      />
    </>
  );
}
