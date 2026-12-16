import { useEffect, useRef, type MouseEvent, type PointerEvent } from "react";
import { PORTFOLIO_IMAGES_BY_LANGUAGE } from "../data";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

export function Portfolio() {
  const { t, language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const portfolioImages = PORTFOLIO_IMAGES_BY_LANGUAGE[language];
  const items = reducedMotion ? portfolioImages : [...portfolioImages, ...portfolioImages];
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef({
    offset: 0,
    pointerId: -1,
    startX: 0,
    startY: 0,
    startOffset: 0,
    dragging: false,
    suppress: false,
    paused: false,
    resumeAt: 0,
  });

  useEffect(() => {
    if (reducedMotion) return;
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(now - last, 48);
      last = now;
      const state = drag.current;
      const half = track.scrollWidth / 2;
      if (half > 0 && !state.dragging && !state.paused && now >= state.resumeAt) {
        state.offset += (half / 30000) * dt;
      }
      if (half > 0) {
        state.offset = ((state.offset % half) + half) % half;
        track.style.transform = `translate3d(${-state.offset}px, 0, 0)`;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [reducedMotion, language]);

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.button !== 0) return;
    const state = drag.current;
    state.pointerId = event.pointerId;
    state.startX = event.clientX;
    state.startY = event.clientY;
    state.startOffset = state.offset;
    state.dragging = false;
    state.paused = true;
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (state.pointerId !== event.pointerId) return;
    const dx = event.clientX - state.startX;
    const dy = event.clientY - state.startY;
    if (!state.dragging) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      if (Math.abs(dy) > Math.abs(dx)) {
        state.pointerId = -1;
        state.paused = false;
        state.resumeAt = performance.now() + 500;
        return;
      }
      state.dragging = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch {
        /* The pointer can already be gone in a fast swipe. */
      }
    }
    state.offset = state.startOffset - dx;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const state = drag.current;
    if (state.pointerId !== event.pointerId) return;
    if (state.dragging) state.suppress = true;
    state.dragging = false;
    state.pointerId = -1;
    state.paused = false;
    state.resumeAt = performance.now() + 900;
  };

  const onClickCapture = (event: MouseEvent<HTMLDivElement>) => {
    if (!drag.current.suppress) return;
    event.preventDefault();
    event.stopPropagation();
    drag.current.suppress = false;
  };

  const pause = () => {
    if (reducedMotion) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    drag.current.paused = true;
  };

  const resume = () => {
    drag.current.paused = false;
    drag.current.resumeAt = performance.now() + 400;
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="wrap section portfolio-head">
        <Reveal>
          <p className="eyebrow">{t.portfolio.eyebrow}</p>
          <h2 className="section-title">{t.portfolio.title}</h2>
          <p className="portfolio-note">{t.portfolio.note}</p>
        </Reveal>
      </div>

      <div
        className="portfolio-viewport"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        onMouseEnter={pause}
        onMouseLeave={resume}
      >
        <div className="portfolio-track" ref={trackRef}>
          {items.map((item, idx) => {
            const isVideo = item.preview.endsWith(".mp4");
            const isDuplicate = idx >= portfolioImages.length;

            return (
              <a
                key={`${item.preview}-${idx}`}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                aria-hidden={isDuplicate || undefined}
                aria-label={isDuplicate ? undefined : t.portfolio.imageAlt}
                tabIndex={isDuplicate ? -1 : undefined}
                className="portfolio-card"
                draggable={false}
              >
                {isVideo ? (
                  <video
                    key={item.preview}
                    src={item.preview}
                    autoPlay
                    loop
                    muted
                    playsInline
                    className="portfolio-media"
                  />
                ) : (
                  <img
                    src={item.preview}
                    alt=""
                    className="portfolio-media"
                    draggable={false}
                    loading="lazy"
                  />
                )}
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
