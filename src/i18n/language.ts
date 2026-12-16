import { LANGUAGE_STORAGE_KEY } from "./config";

export type Language = "pt" | "en";

export function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(LANGUAGE_STORAGE_KEY);
    if (saved === "pt" || saved === "en") {
      return saved;
    }
  } catch {
    /* Private browsing can block storage. Fall through to the browser language. */
  }

  const browserLanguages = navigator.languages?.length
    ? navigator.languages
    : [navigator.language];

  const prefersPortuguese = browserLanguages.some((lang) =>
    lang.toLowerCase().startsWith("pt")
  );

  return prefersPortuguese ? "pt" : "en";
}

export function saveLanguage(language: Language): void {
  try {
    localStorage.setItem(LANGUAGE_STORAGE_KEY, language);
  } catch {
    /* Ignore storage failures. The in-memory language still updates. */
  }
}
