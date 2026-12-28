import Hero from './Hero.jsx';
import PaintReveal from './PaintReveal.jsx';
import Ledger from './Ledger.jsx';
import { MANIFESTO, TICKER, photo } from '../data/content.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { ArrowRight, ArrowUpRight, MountainIcon, SnowIcon, WindIcon } from './Icons.jsx';

function Ticker() {
  const items = [...TICKER, ...TICKER];
  return (
    <div className="ticker" aria-hidden="true" data-testid="ticker">
      <div className="ticker__track">
        {items.map((t, i) => (
          <span className="ticker__item" key={`${t}-${i}`}>
            {t} <i>◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}

function Manifesto() {
  return (
    <section className="manifesto section section--ice" id="studio" data-testid="manifesto">
      <div className="wrap">
        <header className="sec-head sec-head--split">
          <div>
            <p className="kicker kicker--dark"><span>02</span> The studio on the high line</p>
            <h2 className="sec-title">We build where the snowline moves.</h2>
          </div>
          <p className="sec-lede sec-lede--dark">
            Zermatt &amp; Ice is a six-person practice of alpine architects, glaciologists and timber engineers
            working between the village and the 4,478 m summit. Twelve sites are standing; every one of them
            is re-surveyed each spring.
          </p>
        </header>

        <ol className="principles" data-testid="principles">
          {MANIFESTO.map((m) => (
            <li className="principle reveal" key={m.no}>
              <span className="principle__no">{m.no}</span>
              <h3 className="principle__title">{m.title}</h3>
              <p className="principle__body">{m.body}</p>
            </li>
          ))}
        </ol>

        <div className="fieldstrip" data-testid="fieldstrip">
          <figure className="fieldstrip__plate fieldstrip__plate--wide reveal">
            <img
              src={photo('x-skier', 1200)}
              alt="A skier in a red jacket carving a turn across a sunlit snowy slope."
              width="1200"
              height="800"
              loading="lazy"
            />
            <figcaption>FIELD 01 — SNOW-LOAD SURVEY, TÄSCH SLOPE · FEB 2026</figcaption>
          </figure>
          <figure className="fieldstrip__plate fieldstrip__plate--tall reveal">
            <img
              src={photo('x-cablecar', 900)}
              alt="A red cable car hanging above frost-covered pines in the Swiss Alps."
              width="900"
              height="600"
              loading="lazy"
            />
            <figcaption>FIELD 02 — GONDOLA LINE CLEARANCE · RIFFELALP</figcaption>
          </figure>
          <aside className="fieldstrip__note reveal">
            <img
              className="fieldstrip__cut"
              src="./zermatt-climber-cut.webp"
              alt="Mountaineer in a yellow jacket swinging two ice axes while ascending a snowy slope."
              width="810"
              height="751"
              loading="lazy"
            />
            <div className="fieldstrip__quotebox">
              <p className="fieldstrip__q">“We measure the mountain in February, draw it in March, and build between the melts.”</p>
              <p className="fieldstrip__by">Lina Biner — founding partner · 05:40, Hörnli ridge</p>
            </div>
          </aside>
        </div>

        <dl className="statband" data-testid="statband">
          <div><dt>Sites built</dt><dd>12</dd></div>
          <div><dt>Highest station</dt><dd>4,478 m</dd></div>
          <div><dt>Peak roof load</dt><dd>5.8 kN/m²</dd></div>
          <div><dt>Years on the ridge</dt><dd>14</dd></div>
        </dl>
      </div>
    </section>
  );
}

function NextBand() {
  return (
    <section className="nextband" data-testid="nextband" aria-labelledby="nextband-title">
      <img className="nextband__bg" src={photo('x-matterhorn-wide', 1600)} alt="" loading="lazy" width="1600" height="1200" />
      <div className="nextband__veil" aria-hidden="true" />
      <div className="wrap nextband__in">
        <p className="kicker"><span>04</span> Next step</p>
        <h2 id="nextband-title" className="nextband__title">Have a site above the tree line?</h2>
        <p className="nextband__lede">
          Bring us a slope, a ridge or a glacier edge. We will model the snow before we sketch a wall.
        </p>
        <div className="nextband__actions">
          <a className="btn btn--cyan" href="#/bookings" data-testid="nextband-book">
            Start a project enquiry <ArrowRight />
          </a>
          <a className="btn btn--ghost" href="#/lab" data-testid="nextband-lab">
            Open the Snow-Load Lab <ArrowUpRight />
          </a>
        </div>
        <p className="nextband__chips" aria-hidden="true">
          <span><MountainIcon size={14} /> Glacier vaults</span>
          <span><SnowIcon size={14} /> Snow-load modelling</span>
          <span><WindIcon size={14} /> Wind &amp; drift</span>
        </p>
      </div>
    </section>
  );
}

export default function HomeView({ onScrollTo }) {
  const reduced = useReducedMotion();
  return (
    <>
      <Hero onScrollTo={onScrollTo} />
      <Ticker />
      <PaintReveal reduced={reduced} />
      <Manifesto />
      <Ledger />
      <NextBand />
    </>
  );
}
