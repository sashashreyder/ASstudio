import { useEffect, useRef, useState, type MouseEvent } from "react";
import { CONFIG } from "../data";
import { useLanguage } from "../i18n/LanguageContext";
import { CoffeeIcon } from "./icons";

const INTRO_KEY = "as-support-intro";
const INTRO_MS = 2600;

function introSeen() {
  try {
    return sessionStorage.getItem(INTRO_KEY) === "1";
  } catch {
    return true;
  }
}

function markIntroSeen() {
  try {
    sessionStorage.setItem(INTRO_KEY, "1");
  } catch {
    /* Private browsing can block session storage. */
  }
}

export function KofiWidget() {
  const { t } = useLanguage();
  const rootRef = useRef<HTMLAnchorElement>(null);
  const [introOpen, setIntroOpen] = useState(() => {
    if (introSeen() || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
    return true;
  });
  const [revealed, setRevealed] = useState(false);
  const label = t.footer.kofi;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const onChange = () => {
      if (!media.matches) return;
      markIntroSeen();
      setIntroOpen(false);
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!introOpen) return;
    const timer = window.setTimeout(() => {
      markIntroSeen();
      setIntroOpen(false);
    }, INTRO_MS);
    return () => window.clearTimeout(timer);
  }, [introOpen]);

  useEffect(() => {
    if (!revealed) return;
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current?.contains(event.target as Node)) return;
      setRevealed(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [revealed]);

  const expanded = introOpen || revealed;

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    const touch = window.matchMedia("(hover: none), (pointer: coarse)").matches;
    if (!touch || expanded) return;
    event.preventDefault();
    setRevealed(true);
  };

  return (
    <a
      ref={rootRef}
      className={expanded ? "kofi-float is-open" : "kofi-float"}
      href={CONFIG.kofiUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${label} (${t.nav.newTab})`}
      onClick={onClick}
    >
      <CoffeeIcon padded />
      <span className="kofi-float-label" aria-hidden="true">
        {label}
      </span>
    </a>
  );
}
