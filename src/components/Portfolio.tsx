import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { PORTFOLIO_IMAGES_BY_LANGUAGE, type PortfolioItem } from "../data";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useLanguage } from "../i18n/LanguageContext";
import { Reveal } from "./Reveal";

const CARD_STEP = 280 + 16;

function PortfolioVideo({
  src,
  playing,
}: {
  src: string;
  playing: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (playing) {
      if (video.preload !== "metadata") video.preload = "metadata";
      const play = video.play();
      if (play) play.catch(() => undefined);
      return;
    }

    video.pause();
  }, [playing]);

  return (
    <video
      ref={ref}
      src={src}
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      className="portfolio-media"
    />
  );
}

export function Portfolio() {
  const { t, language } = useLanguage();
  const reducedMotion = useReducedMotion();
  const portfolioImages = PORTFOLIO_IMAGES_BY_LANGUAGE[language];
  const items = useMemo(
    () => (reducedMotion ? portfolioImages : [...portfolioImages, ...portfolioImages]),
    [portfolioImages, reducedMotion],
  );
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [pageHidden, setPageHidden] = useState(
    () => typeof document !== "undefined" && document.hidden,
  );
  const [visibleVideos, setVisibleVideos] = useState<Record<string, boolean>>({});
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
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    const viewport = viewportRef.current;
    if (!viewport) return;

    const observer = new IntersectionObserver(
      (entries) => {
        setVisibleVideos((current) => {
          const next = { ...current };
          for (const entry of entries) {
            const key = (entry.target as HTMLElement).dataset.videoKey;
            if (!key) continue;
            next[key] = entry.isIntersecting && entry.intersectionRatio > 0.2;
          }
          return next;
        });
      },
      { root: null, threshold: [0, 0.2, 0.6] },
    );

    const videos = viewport.querySelectorAll<HTMLElement>("[data-video-key]");
    videos.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items, language, reducedMotion]);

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
      const motionPaused = userPaused || pageHidden;
      if (
        half > 0 &&
        !state.dragging &&
        !state.paused &&
        !motionPaused &&
        now >= state.resumeAt
      ) {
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
  }, [reducedMotion, language, userPaused, pageHidden]);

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

  const nudge = (direction: -1 | 1) => {
    if (reducedMotion) {
      viewportRef.current?.scrollBy({ left: direction * CARD_STEP, behavior: "smooth" });
      return;
    }
    drag.current.offset += direction * CARD_STEP;
    drag.current.resumeAt = performance.now() + 900;
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      nudge(1);
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      nudge(-1);
    } else if (event.key === " " || event.key === "Spacebar") {
      if (reducedMotion) return;
      event.preventDefault();
      setUserPaused((paused) => !paused);
    }
  };

  const videosAllowed = !reducedMotion && !userPaused && !pageHidden;

  const renderCard = (item: PortfolioItem, idx: number) => {
    const isVideo = item.preview.endsWith(".mp4");
    const isDuplicate = idx >= portfolioImages.length;
    const videoKey = `${item.preview}-${idx}`;
    const label = `${t.portfolio.openProject}: ${item.title}`;

    return (
      <a
        key={videoKey}
        href={item.link}
        target="_blank"
        rel="noopener noreferrer"
        aria-hidden={isDuplicate || undefined}
        aria-label={isDuplicate ? undefined : `${label} (${t.nav.newTab})`}
        tabIndex={isDuplicate ? -1 : undefined}
        className="portfolio-card"
        draggable={false}
      >
        {isVideo ? (
          <span data-video-key={videoKey}>
            <PortfolioVideo
              src={item.preview}
              playing={videosAllowed && Boolean(visibleVideos[videoKey])}
            />
          </span>
        ) : (
          <img
            src={item.preview}
            alt=""
            className="portfolio-media"
            draggable={false}
            loading="lazy"
            decoding="async"
          />
        )}
      </a>
    );
  };

  return (
    <section id="portfolio" className="portfolio-section">
      <div className="wrap section portfolio-head">
        <Reveal>
          <div className="portfolio-heading">
            <div>
              <p className="eyebrow">{t.portfolio.eyebrow}</p>
              <h2 className="section-title">{t.portfolio.title}</h2>
            </div>
            {!reducedMotion && (
              <button
                type="button"
                className="portfolio-pause"
                onClick={() => setUserPaused((paused) => !paused)}
                aria-pressed={userPaused}
              >
                {userPaused ? t.portfolio.play : t.portfolio.pause}
              </button>
            )}
          </div>
        </Reveal>
      </div>

      <div
        ref={viewportRef}
        className="portfolio-viewport"
        role="region"
        aria-roledescription="carousel"
        aria-label={t.portfolio.carousel}
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onClickCapture={onClickCapture}
        onMouseEnter={pause}
        onMouseLeave={resume}
        onKeyDown={onKeyDown}
      >
        <div className="portfolio-track" ref={trackRef}>
          {items.map((item, idx) => renderCard(item, idx))}
        </div>
      </div>
    </section>
  );
}
