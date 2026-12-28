export default function ConsultBand({ onOpen }) {
  return (
    <section className="section section--consult" id="consult" aria-labelledby="consult-band-title">
      <div className="section__inner">
        <div className="consult" data-reveal>
          <div className="consult__left">
            <span className="eyebrow">Private consultation</span>
            <h2 className="consult__title" id="consult-band-title">
              Tell me <em>where you are.</em>
            </h2>
          </div>
          <div className="consult__right">
            <p className="consult__copy">
              A first conversation is forty-five minutes, no fee, and no pitch. You bring the situation
              as it is; I will tell you honestly whether I am the right person to help. I read every
              message myself and reply within two business days.
            </p>
            <div className="consult__actions">
              <button type="button" className="btn btn--solid consult__cta" onClick={onOpen} data-open-consult>
                Request a conversation
                <span className="consult__cta-arrow" aria-hidden="true">
                  →
                </span>
              </button>
              <span className="consult__alt">
                Or write directly:{' '}
                <a href="mailto:hello@camilareyes.co">hello@camilareyes.co</a>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
