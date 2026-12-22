import { useEffect, useRef } from "react";
import { useLanguage } from "../i18n/LanguageContext";
import { ArrowIcon } from "./icons";
import { WhatsAppCta } from "./WhatsAppCta";

function HeroMark() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine)");
    if (reduce.matches || !fine.matches) return;

    let frame = 0;
    const onMove = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        node.style.setProperty("--px", px.toFixed(3));
        node.style.setProperty("--py", py.toFixed(3));
      });
    };
    const reset = () => {
      node.style.setProperty("--px", "0");
      node.style.setProperty("--py", "0");
    };

    node.addEventListener("pointermove", onMove);
    node.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("pointermove", onMove);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="mark hero-rise d4" ref={ref} aria-hidden="true">
      <svg className="mark-svg" viewBox="0 0 640 560">
        <g className="shift-a">
          <circle className="mark-line" cx="318" cy="286" r="198" strokeWidth="1.35" opacity="0.42" />
          <ellipse
            className="mark-line"
            cx="330"
            cy="278"
            rx="236"
            ry="108"
            strokeWidth="1.15"
            opacity="0.32"
            transform="rotate(-16 330 278)"
          />
          <ellipse
            className="mark-line"
            cx="300"
            cy="300"
            rx="168"
            ry="214"
            strokeWidth="1.05"
            opacity="0.22"
            transform="rotate(28 300 300)"
          />
        </g>
        <g className="orbit">
          <circle className="mark-lime" cx="318" cy="88" r="8" />
          <circle className="mark-line" cx="138" cy="360" r="6" strokeWidth="1.5" />
        </g>
        <g className="shift-b">
          <circle className="mark-line" cx="214" cy="338" r="72" strokeWidth="1.45" opacity="0.72" />
          <circle className="mark-solid" cx="392" cy="248" r="92" />
          <path
            className="mark-line"
            d="M86 236C168 92 286 74 470 138"
            strokeWidth="1.25"
            opacity="0.4"
          />
        </g>
        <g className="orbit orbit-reverse">
          <circle className="mark-line" cx="500" cy="286" r="5.5" strokeWidth="1.4" />
          <circle className="mark-lime" cx="150" cy="286" r="4.5" />
        </g>
        <g className="shift-c">
          <circle className="mark-line" cx="268" cy="176" r="28" strokeWidth="1.35" opacity="0.6" />
          <circle className="mark-seed" cx="424" cy="214" r="18" />
          <path
            className="mark-line"
            d="M148 404c84 58 196 74 312 16"
            strokeWidth="1.25"
            opacity="0.34"
          />
        </g>
      </svg>
    </div>
  );
}

export function Hero() {
  const { t, formLink } = useLanguage();

  return (
    <section className="hero" id="top">
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="eyebrow hero-rise">{t.hero.eyebrow}</p>
          <h1 className="hero-title hero-rise d1">
            <span>{t.hero.line1}</span>
            <em>{t.hero.line2}</em>
          </h1>
          <p className="hero-lead hero-rise d2">{t.hero.lead}</p>
          <p className="hero-body hero-rise d3">{t.hero.body}</p>
          <div className="hero-actions hero-rise d4">
            <a
              className="btn btn-primary"
              href={formLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              {t.hero.primaryCta}
              <ArrowIcon />
              <span className="sr-only">({t.nav.newTab})</span>
            </a>
            <a className="btn btn-ghost hero-secondary" href="#portfolio">
              {t.hero.secondaryCta}
            </a>
            <WhatsAppCta label={t.hero.whatsapp} />
          </div>
        </div>
        <HeroMark />
      </div>
    </section>
  );
}
