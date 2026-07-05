"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import HeroContent from "./HeroContent";
import ScrollIndicator from "./ScrollIndicator";

export type IntroSegmentSrc = { src: string; duration: number };

const INTRO_SEEN_KEY = "wlbl:intro-seen";
/** Seconds of the film auto-played on load before scroll takes over. */
const AUTO_PLAY_SECONDS = 1.1;
/** Fraction of the scrub timeline occupied by the film (rest is the dissolve/hero). */
const FILM_END = 0.84;
/** Dissolve window on the timeline. */
const DISSOLVE_START = 0.8;
const DISSOLVE_END = 0.96;
/** Give up on the film and land on the hero if it can't start in time. */
const LOAD_TIMEOUT_MS = 6500;

type Phase = "boot" | "film" | "skipped";

export default function CinematicIntro({
  segments,
  mobileSegments,
  poster,
  heroImage,
}: {
  segments: IntroSegmentSrc[];
  mobileSegments: IntroSegmentSrc[];
  poster: string | null;
  heroImage: string;
}) {
  const [phase, setPhase] = useState<Phase>("boot");
  const [isMobile, setIsMobile] = useState(false);
  const [dissolve, setDissolve] = useState(0);
  const [filmVisible, setFilmVisible] = useState(true);
  const [indicatorOn, setIndicatorOn] = useState(false);

  const wrapperRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const videoRefs = useRef<(HTMLVideoElement | null)[]>([]);
  const raf = useRef(0);
  const state = useRef({
    displayT: 0, // damped playhead in seconds
    autoT: 0, // furthest point reached by the auto-play lead-in
    autoDone: false,
    scrolledPastAuto: false,
    activeSeg: 0,
    seekBusy: false,
    completed: false,
    started: false,
  });

  const activeSegments = useMemo(
    () => (isMobile ? mobileSegments : segments),
    [isMobile, segments, mobileSegments],
  );
  const totalDuration = useMemo(
    () => activeSegments.reduce((acc, s) => acc + s.duration, 0),
    [activeSegments],
  );

  // ------- boot: decide skip vs film -------
  useEffect(() => {
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    setIsMobile(mobile);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const seen = localStorage.getItem(INTRO_SEEN_KEY) === "1";
    const usable = (mobile ? mobileSegments : segments).length > 0;
    setPhase(seen || reduced || !usable ? "skipped" : "film");
  }, [segments, mobileSegments]);

  const markComplete = useCallback(() => {
    if (!state.current.completed) {
      state.current.completed = true;
      try {
        localStorage.setItem(INTRO_SEEN_KEY, "1");
      } catch {}
    }
  }, []);

  // ------- film engine -------
  useEffect(() => {
    if (phase !== "film") return;

    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const s = state.current;
    let disposed = false;
    let lastTs = performance.now();

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const resize = () => {
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    // Start the ~1s auto-play as soon as the first clip can render frames.
    const first = videoRefs.current[0];
    const loadTimer = window.setTimeout(() => {
      if (!s.started && !disposed) {
        console.warn("[intro] film could not start in time — landing on hero");
        setPhase("skipped");
      }
    }, LOAD_TIMEOUT_MS);

    const tryStart = () => {
      if (s.started || disposed || !first) return;
      if (first.readyState >= 2) {
        s.started = true;
        setIndicatorOn(true);
        first.play().catch(() => {
          // Autoplay rejected: stay at frame 0, scroll still drives the film.
        });
      }
    };
    first?.addEventListener("canplay", tryStart);
    tryStart();

    const segStart = (idx: number) =>
      activeSegments.slice(0, idx).reduce((a, seg) => a + seg.duration, 0);

    const locate = (t: number): [number, number] => {
      let acc = 0;
      for (let i = 0; i < activeSegments.length; i++) {
        const d = activeSegments[i].duration;
        if (t <= acc + d || i === activeSegments.length - 1) {
          return [i, Math.min(Math.max(t - acc, 0), d - 0.05)];
        }
        acc += d;
      }
      return [0, 0];
    };

    const drawCover = (video: HTMLVideoElement) => {
      const vw = video.videoWidth || 1920;
      const vh = video.videoHeight || 1080;
      const cw = canvas.width;
      const ch = canvas.height;
      const scale = Math.max(cw / vw, ch / vh);
      const dw = vw * scale;
      const dh = vh * scale;
      ctx.drawImage(video, (cw - dw) / 2, (ch - dh) / 2, dw, dh);
    };

    const tick = (ts: number) => {
      if (disposed) return;
      const dt = Math.min((ts - lastTs) / 1000, 0.1);
      lastTs = ts;

      const scrollMax = wrapper.offsetHeight - window.innerHeight;
      const rawP =
        scrollMax > 0 ? Math.min(Math.max(-wrapper.getBoundingClientRect().top / scrollMax, 0), 1) : 0;

      // --- scroll indicator + dissolve + completion ---
      const d = Math.min(
        Math.max((rawP - DISSOLVE_START) / (DISSOLVE_END - DISSOLVE_START), 0),
        1,
      );
      setDissolve(d);
      setFilmVisible(rawP < DISSOLVE_END);
      setIndicatorOn(s.started && rawP < 0.03);
      if (rawP >= DISSOLVE_END) markComplete();

      // --- resolve the film playhead ---
      const scrollT = Math.min(rawP / FILM_END, 1) * totalDuration;
      const auto = videoRefs.current[0];

      if (!s.autoDone && auto && s.started) {
        s.autoT = Math.max(s.autoT, auto.currentTime);
        if (s.autoT >= AUTO_PLAY_SECONDS || scrollT > s.autoT) {
          auto.pause();
          s.autoDone = true;
        }
      }
      if (scrollT > AUTO_PLAY_SECONDS) s.scrolledPastAuto = true;

      // Keep the auto-played frame until the user actually catches up,
      // so the film never jumps backwards after the lead-in.
      const floor = s.autoDone && !s.scrolledPastAuto ? s.autoT : 0;
      const targetT = Math.max(scrollT, floor);

      if (!s.autoDone && s.started) {
        // During the lead-in the video plays natively; mirror its time.
        s.displayT = s.autoT;
        if (auto) drawCover(auto);
      } else {
        s.displayT += (targetT - s.displayT) * Math.min(1, dt * 7);
        const [idx, localT] = locate(s.displayT);
        const video = videoRefs.current[idx];
        if (video) {
          if (idx !== s.activeSeg) {
            s.activeSeg = idx;
            s.seekBusy = false;
          }
          if (
            !s.seekBusy &&
            video.readyState >= 2 &&
            Math.abs(video.currentTime - localT) > 0.034
          ) {
            s.seekBusy = true;
            const onSeeked = () => {
              s.seekBusy = false;
              video.removeEventListener("seeked", onSeeked);
            };
            video.addEventListener("seeked", onSeeked);
            try {
              video.currentTime = localT;
            } catch {
              s.seekBusy = false;
            }
          }
          if (video.readyState >= 2) drawCover(video);
        }
      }

      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    // Warm up later segments once idle.
    const warm = window.setTimeout(() => {
      videoRefs.current.slice(1).forEach((v) => v?.load());
    }, 2500);

    return () => {
      disposed = true;
      window.clearTimeout(loadTimer);
      window.clearTimeout(warm);
      window.removeEventListener("resize", resize);
      first?.removeEventListener("canplay", tryStart);
      cancelAnimationFrame(raf.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, activeSegments, totalDuration]);

  // ------- skipped: static hero -------
  if (phase === "skipped") {
    return (
      <section className="relative h-[100svh] overflow-hidden" aria-label="Hero">
        <img
          src={heroImage}
          alt="Maternity portrait in warm golden light"
          className="fade-in absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink" />
        <div className="vignette" />
        <div className="relative h-full">
          <HeroContent animateIn />
        </div>
        <ScrollIndicator visible label="Scroll to explore" />
        <ReplayButton />
      </section>
    );
  }

  const scrubHeightVh =
    100 + activeSegments.length * (isMobile ? 85 : 115) + 60;

  return (
    <section
      ref={wrapperRef}
      className="relative"
      style={{ height: phase === "film" ? `${scrubHeightVh}svh` : "200svh" }}
      aria-label="Cinematic introduction"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden bg-ink">
        {/* film canvas */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full transition-opacity duration-300"
          style={{ opacity: filmVisible ? 1 - dissolve : 0 }}
        />
        {poster && (
          <img
            src={poster}
            alt=""
            aria-hidden="true"
            onError={(e) => (e.currentTarget.style.display = "none")}
            className="absolute inset-0 h-full w-full object-cover transition-opacity duration-1000"
            style={{ opacity: state.current.started ? 0 : 0.5 }}
          />
        )}

        {/* hidden film sources */}
        {phase === "film" &&
          activeSegments.map((seg, i) => (
            <video
              key={seg.src}
              ref={(el) => {
                videoRefs.current[i] = el;
              }}
              src={seg.src}
              muted
              playsInline
              preload={i === 0 ? "auto" : "metadata"}
              crossOrigin="anonymous"
              className="hidden"
            />
          ))}

        {/* hero reveal */}
        <div
          className="absolute inset-0"
          style={{ pointerEvents: dissolve > 0.55 ? "auto" : "none" }}
        >
          <img
            src={heroImage}
            alt="Maternity portrait in warm golden light"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: dissolve,
              transform: `scale(${1.07 - dissolve * 0.07})`,
            }}
          />
          <div
            className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink"
            style={{ opacity: dissolve }}
          />
          <div className="vignette" style={{ opacity: dissolve }} />
          <div className="relative h-full" style={{ opacity: dissolve === 0 ? 0 : 1 }}>
            <HeroContent progress={dissolve} />
          </div>
        </div>

        <ScrollIndicator visible={indicatorOn} />
      </div>
    </section>
  );
}

function ReplayButton() {
  return (
    <button
      type="button"
      onClick={() => {
        try {
          localStorage.removeItem(INTRO_SEEN_KEY);
        } catch {}
        window.scrollTo(0, 0);
        window.location.reload();
      }}
      className="exif absolute right-6 bottom-8 z-20 cursor-pointer border-b border-transparent pb-0.5 transition-colors hover:border-gold-dim hover:text-gold-bright"
      aria-label="Replay the cinematic intro"
    >
      ↻ Replay film
    </button>
  );
}
