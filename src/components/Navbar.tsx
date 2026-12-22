import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeSwitcher } from "./ThemeSwitcher";
import { ArrowIcon } from "./icons";
import { WhatsAppCta } from "./WhatsAppCta";
import { Wordmark } from "./Wordmark";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const { t, formLink } = useLanguage();
  const headerRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const header = headerRef.current;
    const focusable = () =>
      header
        ? [...header.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")]
        : [];
    menuRef.current?.querySelector<HTMLElement>("a[href]")?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsOpen(false);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusable();
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      const outside = !header?.contains(active);
      if (event.shiftKey && (active === first || outside)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && (active === last || outside)) {
        event.preventDefault();
        first.focus();
      }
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
    <header className="nav" ref={headerRef}>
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
          <a href="#processo">{t.nav.process}</a>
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
            ref={toggleRef}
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

      <button
        type="button"
        className={isOpen ? "nav-backdrop is-open" : "nav-backdrop"}
        tabIndex={-1}
        aria-hidden="true"
        onClick={close}
      />

      <div
        id="mobile-menu"
        ref={menuRef}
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
            <a href="#processo" onClick={close}>
              {t.nav.process}
            </a>
            <a href="#studio-goods" onClick={close}>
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
              <WhatsAppCta label={t.services.whatsapp} />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
