import { useLanguage } from "../i18n/LanguageContext";
import { ArrowIcon } from "./icons";
import { WhatsAppCta } from "./WhatsAppCta";
import { Reveal } from "./Reveal";

export function Process() {
  const { t, formLink } = useLanguage();

  return (
    <>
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
                <span className="step-no" aria-hidden="true">
                  0{index + 1}
                </span>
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
            <WhatsAppCta label={t.process.whatsapp} />
          </div>
        </Reveal>
      </div>
    </section>

    <section className="band reviews-section" aria-labelledby="reviews-heading">
      <div className="wrap section">
        <Reveal>
          <h2 id="reviews-heading">{t.process.reviewsTitle}</h2>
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
    </section>
    </>
  );
}
