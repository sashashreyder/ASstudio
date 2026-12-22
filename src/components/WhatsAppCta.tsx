import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { WhatsAppIcon } from "./icons";

export function WhatsAppCta({ label }: { label: string }) {
  const { t } = useLanguage();

  return (
    <a
      className="wa-cta"
      href={CONFIG.whatsapp}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${t.nav.newTab})`}
      title={label}
    >
      <WhatsAppIcon />
    </a>
  );
}
