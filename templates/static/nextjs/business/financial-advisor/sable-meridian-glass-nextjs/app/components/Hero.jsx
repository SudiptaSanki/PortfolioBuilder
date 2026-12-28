import HeroShader from './HeroShader';

export default function Hero() {
  return (
    <section className="hero" id="hero" aria-labelledby="hero-title">
      <HeroShader />
      <div className="hero-scrim" aria-hidden="true" />

      <div className="hero-inner">
        <h1 id="hero-title" className="hero-title">
          <span className="hero-title-line">Interfaces built</span>{' '}
          <span className="hero-title-line">for speed and trust</span>
        </h1>

        <p className="hero-sub">
          Sable Meridian is a design and engineering studio for payment, trading and design-system
          teams. We draw the interface and write the code that ships it.
        </p>

        <div className="hero-actions">
          <a className="prism-wrap" href="#contact">
            <span className="prism-rays" aria-hidden="true" />
            <span className="prism-key">
              <span>Start a project</span>
              <span className="prism-gem" aria-hidden="true" />
            </span>
          </a>
          <a className="hero-link" href="#work">
            See selected work
          </a>
        </div>
      </div>

      <div className="scroll-cue" aria-hidden="true">
        <span className="scroll-cue-text">Scroll</span>
        <span className="scroll-cue-line">
          <span className="scroll-cue-bead" />
        </span>
      </div>
    </section>
  );
}
