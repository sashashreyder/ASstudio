import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export function About() {
  const { t } = useLanguage();

  return (
    <section id="sobre" className="band about-section">
      <div className="atmosphere" aria-hidden="true">
        <span className="field field-1" />
        <span className="field field-2" />
        <span className="field field-3" />
        <span className="field field-4" />
        <span className="field field-5" />
      </div>
      <div className="wrap section">
        <Reveal>
          <p className="eyebrow">{t.about.eyebrow}</p>
          <h2 className="about-title">
            <span>{t.about.line1}</span>
            <em>{t.about.line2}</em>
          </h2>
          <div className="about-copy">
            {t.about.paragraphs.map((paragraph) => (
              <p className="prose" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
