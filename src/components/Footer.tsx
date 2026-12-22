import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from "./icons";
import { KofiButton } from "./KofiButton";
import { Wordmark } from "./Wordmark";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="wrap footer-grid">
        <div>
          <a className="wordmark-link" href="#top" aria-label={CONFIG.studioName}>
            <Wordmark />
          </a>
          <p className="copyright">© 2026–2027 {CONFIG.studioName}</p>
        </div>

        <nav className="footer-links" aria-label={CONFIG.studioName}>
          <a href="#servicos">{t.nav.services}</a>
          <a href="#portfolio">{t.nav.work}</a>
          <a href="#sobre">{t.nav.about}</a>
          <a href="#studio-goods">{t.nav.products}</a>
        </nav>

        <div className="footer-meta">
          <div className="socials">
            <a
              href={CONFIG.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.instagram}
            >
              <InstagramIcon />
            </a>
            <a
              href={CONFIG.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.whatsapp}
            >
              <WhatsAppIcon />
            </a>
            <a
              href={CONFIG.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.footer.facebook}
            >
              <FacebookIcon />
            </a>
          </div>
          <KofiButton />
          <p>{t.footer.place}</p>
          <p>{t.footer.remoteWork}</p>
        </div>
      </div>
    </footer>
  );
}
