import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import type { Translations } from "../i18n/translations";
import { ArrowIcon } from "./icons";
import { Reveal } from "./Reveal";

function ServiceRow({ service }: { service: Translations["services"]["brand"] }) {
  return (
    <article className="service-row">
      <span className="idx">{service.index}</span>
      <div>
        <h3>{service.title}</h3>
        <p className="prose">{service.text}</p>
      </div>
    </article>
  );
}

export function Services() {
  const { t, formLink } = useLanguage();
  const education = t.services.education;

  return (
    <section id="servicos" className="band">
      <div className="wrap section">
        <Reveal>
          <p className="eyebrow">{t.services.eyebrow}</p>
          <h2 className="section-title">{t.services.title}</h2>
          <p className="scope">{t.services.scope}</p>
          <div className="brief">
            <p className="prose">{t.services.brief}</p>
            <p className="prose">
              {t.services.briefBefore}
              <a
                className="inline-link"
                href={CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.services.briefLink}
                <span className="sr-only">({t.nav.newTab})</span>
              </a>
              {t.services.briefAfter}
            </p>
          </div>
        </Reveal>
        <div className="service-list">
          <Reveal>
            <ServiceRow service={t.services.brand} />
          </Reveal>
          <Reveal delay={50}>
            <ServiceRow service={t.services.web} />
          </Reveal>
          <Reveal delay={80}>
            <ServiceRow service={t.services.commercial} />
          </Reveal>
        </div>
      </div>

      <div className="education-band">
        <div className="wrap">
          <Reveal>
            <article className="service-feature">
              <div className="edu-heading">
                <span className="idx">{education.index}</span>
                <div>
                  <h3>{education.title}</h3>
                  <p className="education-lead">{education.lead}</p>
                  <p className="prose">{education.text}</p>
                </div>
              </div>
              <ul className="edu-list">
                  {education.examples.map((example, index) => (
                    <li key={example}>
                      <span>0{index + 1}</span>
                      {example}
                    </li>
                  ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </div>

      <div className="wrap section section-follow">
        <div className="service-list">
          <Reveal>
            <ServiceRow service={t.services.ai} />
          </Reveal>
          <Reveal delay={50}>
            <ServiceRow service={t.services.special} />
          </Reveal>
        </div>
        <Reveal>
          <div className="service-close">
            <h3>{t.services.closeTitle}</h3>
            <p className="prose">{t.services.closeBody}</p>
            <p className="prose">{t.services.closeDetail}</p>
            <div className="close-actions">
              <a
                className="btn btn-primary"
                href={formLink}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.services.proposal}
                <ArrowIcon />
                <span className="sr-only">({t.nav.newTab})</span>
              </a>
              <a
                className="text-link text-link-quiet"
                href={CONFIG.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.services.whatsapp}
                <span className="sr-only">({t.nav.newTab})</span>
              </a>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
