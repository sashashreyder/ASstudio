import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { CoffeeIcon } from "./icons";

export function KofiButton() {
  const { t } = useLanguage();

  return (
    <a
      className="kofi-button"
      href={CONFIG.kofiUrl}
      target="_blank"
      rel="noopener noreferrer"
    >
      <CoffeeIcon />
      <span>{t.footer.kofi}</span>
      <span className="sr-only">({t.nav.newTab})</span>
    </a>
  );
}
