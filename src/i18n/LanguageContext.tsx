/* eslint-disable react-refresh/only-export-components */
import {
  createContext,
  useContext,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { CONFIG } from "../data";
import { briefingFormLinks } from "./config";
import {
  getInitialLanguage,
  saveLanguage,
  type Language,
} from "./language";
import { translations, type Translations } from "./translations";

interface LanguageContextValue {
  language: Language;
  setLanguage: (language: Language) => void;
  t: Translations;
  formLink: string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function upsertMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function updateDocumentMetadata(language: Language) {
  const { title, description, imageAlt } = translations[language].meta;
  const locale = language === "pt" ? "pt_BR" : "en_US";
  const image = `${CONFIG.siteUrl}/og-preview.jpg`;
  const pageUrl = `${CONFIG.siteUrl}/`;
  const alternateLocale = language === "pt" ? "en_US" : "pt_BR";

  document.documentElement.lang = language === "pt" ? "pt-BR" : "en";
  document.documentElement.setAttribute("data-lang", language);
  document.title = title;

  upsertMeta("name", "description", description);
  upsertMeta("property", "og:site_name", CONFIG.brandName);
  upsertMeta("property", "og:title", title);
  upsertMeta("property", "og:description", description);
  upsertMeta("property", "og:locale", locale);
  upsertMeta("property", "og:locale:alternate", alternateLocale);
  upsertMeta("property", "og:image", image);
  upsertMeta("property", "og:image:width", "1200");
  upsertMeta("property", "og:image:height", "630");
  upsertMeta("property", "og:image:alt", imageAlt);
  upsertMeta("property", "og:url", pageUrl);
  upsertMeta("name", "twitter:title", title);
  upsertMeta("name", "twitter:description", description);
  upsertMeta("name", "twitter:image", image);
  upsertMeta("name", "twitter:image:alt", imageAlt);

  const canonical = document.head.querySelector('link[rel="canonical"]');
  if (canonical) canonical.setAttribute("href", pageUrl);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(getInitialLanguage);
  const pendingScroll = useRef<number | null>(null);
  const fadeTimer = useRef<number | null>(null);

  const setLanguage = (nextLanguage: Language) => {
    if (nextLanguage === language) return;
    pendingScroll.current = window.scrollY;
    document.documentElement.classList.add("is-lang-switching");
    if (fadeTimer.current !== null) {
      window.clearTimeout(fadeTimer.current);
      fadeTimer.current = null;
    }
    setLanguageState(nextLanguage);
    saveLanguage(nextLanguage);
  };

  useLayoutEffect(() => {
    updateDocumentMetadata(language);
    if (pendingScroll.current === null) return;

    const y = pendingScroll.current;
    pendingScroll.current = null;
    window.scrollTo(0, y);
    fadeTimer.current = window.setTimeout(() => {
      document.documentElement.classList.remove("is-lang-switching");
      fadeTimer.current = null;
    }, 280);
  }, [language]);

  const value: LanguageContextValue = {
    language,
    setLanguage,
    t: translations[language],
    formLink: briefingFormLinks[language],
  };

  return (
    <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}
