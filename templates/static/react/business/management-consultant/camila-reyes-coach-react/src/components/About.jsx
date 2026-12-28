import { ABOUT_FACTS } from '../data/content.js';

export default function About() {
  return (
    <section className="section" id="about" aria-labelledby="about-title">
      <div className="section__inner">
        <div className="about">
          <div className="about__left" data-reveal>
            <span className="eyebrow">About Camila</span>
            <h2 className="about__title" id="about-title">
              I spent twelve years <em>in the seat</em> before I started coaching.
            </h2>
            <span className="about__sig" aria-hidden="true">
              Camila Reyes
            </span>
          </div>

          <div className="about__right" data-reveal style={{ '--rd': 1 }}>
            <div className="about__prose">
              <p>
                I spent twelve years operating before I started coaching: first as the COO who joined a
                twenty-person company and helped grow it past three hundred, then as a co-founder. I know
                what it feels like to lay people off on a Tuesday and still open your laptop on Wednesday
                morning. I know how loud a board meeting can sound inside your own head.
              </p>
              <p>
                Since 2019 I have worked one to one with founders and CEOs, and with their senior teams.
                My training is in executive coaching and Somatic Experiencing; my approach is plain
                conversation, careful questions, and a willingness to talk about the parts of leadership
                that never make it into the deck.
              </p>
              <p>
                I was born in Oaxaca, live in Mexico City, and work in English and Spanish. When we work
                together, you work with me directly. There is no associate and no fixed curriculum.
              </p>
            </div>

            <dl className="about__facts">
              {ABOUT_FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
