export const THEME_STORAGE_KEY = "as-studio-theme";

export type Theme = "light" | "dark";

export function getSystemTheme(): Theme {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

export function getInitialTheme(): Theme {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === "light" || saved === "dark") {
      return saved;
    }
  } catch {
    /* Private browsing can block storage. Fall through to the system theme. */
  }
  return getSystemTheme();
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* Ignore storage failures. The theme is still applied for this visit. */
  }
}

const themeColor = {
  light: "#DAE4D9",
  dark: "#14221D",
} as const;

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.querySelector('meta[name="theme-color"]');
  meta?.setAttribute("content", themeColor[theme]);
}
