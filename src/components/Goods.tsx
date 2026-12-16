import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { ExternalIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Goods() {
  const { t } = useLanguage();

  return (
    <section id="studio-goods">
      <div className="wrap section goods">
        <Reveal>
          <p className="goods-kicker">
            <span>{t.goods.eyebrow}</span>
            <span className="goods-dot" aria-hidden="true" />
            <span>{t.goods.status}</span>
          </p>
          <h2 className="section-title goods-title">{t.goods.title}</h2>
        </Reveal>
        <Reveal delay={70}>
          <div className="goods-copy">
            <p className="prose">{t.goods.body}</p>
            <p className="prose">{t.goods.next}</p>
            <a
              className="btn btn-primary"
              href={CONFIG.goodsUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.goods.cta}
              <ExternalIcon />
              <span className="sr-only">({t.nav.newTab})</span>
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
