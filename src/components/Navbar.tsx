import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { ArrowIcon } from "./icons";
import { Wordmark } from "./Wordmark";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, formLink } = useLanguage();

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 1100px)");
    const onChange = () => {
      if (media.matches) setIsOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  const close = () => setIsOpen(false);

  return (
    <header className="nav">
      <div className="nav-bar wrap">
        <a
          href="#top"
          className="wordmark-link"
          aria-label={CONFIG.studioName}
          onClick={(event) => {
            event.preventDefault();
            const behavior = window.matchMedia("(prefers-reduced-motion: reduce)").matches
              ? "auto"
              : "smooth";
            window.scrollTo({ top: 0, behavior });
            close();
          }}
        >
          <Wordmark />
        </a>

        <nav className="nav-links" aria-label={CONFIG.studioName}>
          <a href="#servicos">{t.nav.services}</a>
          <a href="#portfolio">{t.nav.work}</a>
          <a href="#sobre">{t.nav.about}</a>
          <a className="nav-link-quiet" href="#studio-goods">
            {t.nav.products}
          </a>
          <div className="nav-tools">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
          <a
            className="btn btn-primary btn-nav"
            href={formLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.nav.proposal}
            <ArrowIcon />
            <span className="sr-only">({t.nav.newTab})</span>
          </a>
        </nav>

        <div className="nav-compact">
          <ThemeSwitcher />
          <LanguageSwitcher />
          <button
            type="button"
            className="nav-toggle"
            aria-expanded={isOpen}
            aria-controls="mobile-menu"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
            <span className="sr-only">{isOpen ? t.nav.closeMenu : t.nav.openMenu}</span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        className={isOpen ? "nav-mobile is-open" : "nav-mobile"}
        inert={!isOpen}
      >
        <div className="nav-mobile-inner">
          <div className="nav-mobile-links wrap">
            <a href="#servicos" onClick={close}>
              {t.nav.services}
            </a>
            <a href="#portfolio" onClick={close}>
              {t.nav.work}
            </a>
            <a href="#sobre" onClick={close}>
              {t.nav.about}
            </a>
            <a className="nav-mobile-quiet" href="#studio-goods" onClick={close}>
              {t.nav.products}
            </a>
            <div className="nav-mobile-actions">
              <a
                className="btn btn-primary"
                href={formLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={close}
              >
                {t.nav.proposal}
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
        </div>
      </div>
    </header>
  );
}
