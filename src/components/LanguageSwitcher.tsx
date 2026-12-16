import { useLanguage } from "../i18n/LanguageContext";
import type { Language } from "../i18n/language";

const languages: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "pt", label: "PT" },
];

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();

  return (
    <div className="lang-switch" role="group" aria-label={t.nav.language}>
      {languages.map(({ code, label }, index) => (
        <span key={code} className="flex items-center">
          {index > 0 && (
            <span className="slash" aria-hidden="true">
              /
            </span>
          )}
          <button
            type="button"
            onClick={() => setLanguage(code)}
            aria-pressed={language === code}
          >
            {label}
          </button>
        </span>
      ))}
    </div>
  );
}
