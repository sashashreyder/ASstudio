import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { ArrowIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Process() {
  const { t, formLink } = useLanguage();

  return (
    <section id="processo" className="band">
      <div className="wrap section">
        <Reveal>
          <p className="eyebrow">{t.process.eyebrow}</p>
          <h2 className="section-title">{t.process.title}</h2>
        </Reveal>
        <div className="steps">
          {t.process.steps.map((step, index) => (
            <Reveal key={step.title} delay={index * 60}>
              <article className="step">
                <span className="step-no">0{index + 1}</span>
                <h3>{step.title}</h3>
                <p className="prose">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="process-cta">
            <a
              className="btn btn-primary"
              href={formLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.process.cta}
              <ArrowIcon />
              <span className="sr-only">({t.nav.newTab})</span>
            </a>
            <a
              className="text-link text-link-quiet"
              href={CONFIG.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.process.whatsapp}
              <span className="sr-only">({t.nav.newTab})</span>
            </a>
          </div>
        </Reveal>

        <div className="reviews">
          <Reveal>
            <h2>{t.process.reviewsTitle}</h2>
          </Reveal>
          <div className="review-grid">
            {t.process.reviews.map((review, index) => (
              <Reveal key={review.name} delay={index * 60}>
                <blockquote className="review">
                  <p>{review.text}</p>
                  <footer>
                    <strong>{review.name}</strong>
                    {review.business}
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
