import { useEffect, useRef, useState } from "react";
import type { SiteTheme } from "../../../components/site/siteTheme";

const BASE = `${import.meta.env.BASE_URL}cases/`;

type CaseFilmProps = {
  /** Path in public/cases without the extension, for example "default/reel". */
  name: string;
  label: string;
  theme: SiteTheme;
  ratio?: string;
  /** First film on the page: load the poster right away. */
  eager?: boolean;
  /** Second the film starts from. The poster is the same frame. */
  start?: number;
  className?: string;
};

type FullscreenVideo = HTMLVideoElement & { webkitEnterFullscreen?: () => void };

const CONTROL =
  "group/control pointer-events-auto flex size-11 cursor-pointer items-center justify-center border-0 bg-transparent p-0 text-white outline-none";
const DISC =
  "flex size-8 items-center justify-center rounded-full bg-[#0a0c11]/70 transition-colors duration-200 group-hover/control:bg-[#0a0c11] group-focus-visible/control:outline-2 group-focus-visible/control:outline-offset-2 group-focus-visible/control:outline-[#2563eb] md:size-9";

/** Silent looping product film. Loads near the viewport, plays only while visible, can be paused and opened full screen. */
export function CaseFilm({ name, label, theme: t, ratio = "16 / 10", eager = false, start = 0, className = "" }: CaseFilmProps) {
  const ref = useRef<FullscreenVideo>(null);
  const [playing, setPlaying] = useState(false);
  const [canExpand, setCanExpand] = useState(false);
  const [near, setNear] = useState(eager);
  const pausedByUser = useRef(false);
  const from = start ? `#t=${start}` : "";

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    setCanExpand(Boolean(document.fullscreenEnabled || video.webkitEnterFullscreen));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) pausedByUser.current = true;

    const approach = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setNear(true);
        if (!pausedByUser.current) video.preload = "auto";
        approach.disconnect();
      },
      { rootMargin: "600px 0px" },
    );
    const visible = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !pausedByUser.current) void video.play().catch(() => undefined);
        else if (!entry.isIntersecting) video.pause();
      },
      { threshold: 0.2 },
    );
    approach.observe(video);
    visible.observe(video);
    return () => {
      approach.disconnect();
      visible.disconnect();
    };
  }, []);

  const toggle = () => {
    const video = ref.current;
    if (!video) return;
    pausedByUser.current = !video.paused;
    if (video.paused) void video.play().catch(() => undefined);
    else video.pause();
  };

  const expand = () => {
    const video = ref.current;
    if (!video) return;
    if (video.requestFullscreen) void video.requestFullscreen().catch(() => undefined);
    else video.webkitEnterFullscreen?.();
  };

  return (
    <div
      className={`group/film relative w-full overflow-hidden rounded-2xl border border-solid ${t.borderHairline} ${t.panel} ${className}`}
      style={{ aspectRatio: ratio }}
    >
      <video
        ref={ref}
        aria-label={label}
        className="absolute inset-0 size-full object-cover"
        loop
        muted
        playsInline
        poster={near ? `${BASE}${name}.webp` : undefined}
        preload={eager ? "metadata" : "none"}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source media="(max-width: 900px)" src={`${BASE}${name}-m.mp4${from}`} type="video/mp4" />
        <source src={`${BASE}${name}.mp4${from}`} type="video/mp4" />
      </video>
      <div
        className={`pointer-events-none absolute bottom-1 right-1 flex md:bottom-2 md:right-2 transition-opacity duration-200 ${playing ? "opacity-0 group-hover/film:opacity-100 group-focus-within/film:opacity-100 [@media(hover:none)]:opacity-100" : ""}`}
      >
        <button type="button" onClick={toggle} aria-label={playing ? "Pause video" : "Play video"} className={CONTROL}>
          <span className={DISC}>
            <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="currentColor">
              {playing ? <path d="M6 4.5h2.8v11H6zM11.2 4.5H14v11h-2.8z" /> : <path d="M6.5 4.2v11.6L16 10z" />}
            </svg>
          </span>
        </button>
        {canExpand ? (
          <button type="button" onClick={expand} aria-label="Open video full screen" className={CONTROL}>
            <span className={DISC}>
              <svg aria-hidden viewBox="0 0 20 20" className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M12 4h4v4M8 16H4v-4M16 4l-5 5M4 16l5-5" />
              </svg>
            </span>
          </button>
        ) : null}
      </div>
    </div>
  );
}
