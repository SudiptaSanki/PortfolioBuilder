import PendulumHero from './components/PendulumHero.jsx';
import DepthShowcase from './components/DepthShowcase.jsx';
import { PHOTOS } from './lib/data';

const PATHS = [
  { n: '01', href: '/programs/', title: 'Programs', sub: 'Six tracks. Flip for specs.', img: PHOTOS.pathPrograms, alt: 'Hands loading a barbell' },
  { n: '02', href: '/training-lab/', title: 'Load Lab', sub: 'Set your numbers. Get your week.', img: PHOTOS.pathLab, alt: 'Athlete curling a dumbbell in low light' },
  { n: '03', href: '/trial/', title: 'Free week', sub: 'Seven days. No card.', img: PHOTOS.pathTrial, alt: 'Empty dark gym with a loaded barbell' },
];

export default function HomePage() {
  return (
    <>
      <PendulumHero />
      <DepthShowcase />

      <section className="paths" aria-label="Start here">
        <div className="paths__grid">
          {PATHS.map((p) => (
            <a key={p.href} href={p.href} className="path" data-testid={`path-${p.n}`}>
              <span className="path__thumb">
                <img src={p.img} alt={p.alt} width="640" height="420" loading="lazy" />
              </span>
              <span className="path__body">
                <span className="path__no">{p.n}</span>
                <span className="path__title">{p.title}</span>
                <span className="path__sub">{p.sub}</span>
              </span>
              <span className="path__arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}
