"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/*
 * ── Asset paths ──────────────────────────────────────────────────────────────
 * Video:   /public/videos/lunocrete-intro.mp4
 * Logo:    /public/logo.png  (HTML overlay — never burn text into the video)
 *
 * Video spec (final Higgsfield / Kling export):
 *   Duration 5–7 s | 1920×1080 | H.264 MP4 | < 10 MB
 *   Content: lunar/mineral surface, directional light. No text. No logo.
 * ─────────────────────────────────────────────────────────────────────────────
 */

function GrainAndLight({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {/* Concrete grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1, opacity: 0.065 }}
        aria-hidden="true"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="introGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#introGrain)" />
        </svg>
      </div>

      {/* Directional light — warm centre-right */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 68% 72% at 62% 44%, rgba(80,72,62,0.38) 0%, rgba(28,26,24,0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Edge vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 42%, rgba(10,9,8,0.65) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Subtle star field */}
      {!reducedMotion && (
        <div className="absolute inset-0 pointer-events-none" style={{ zIndex: 1 }} aria-hidden="true">
          {([
            [12, 18], [28, 8], [74, 14], [88, 22], [6, 55],
            [92, 68], [18, 82], [66, 78], [45, 6], [80, 44],
          ] as [number, number][]).map(([x, y], i) => (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${x}%`,
                top: `${y}%`,
                width: 1.5,
                height: 1.5,
                borderRadius: "50%",
                background: "#C8C7C2",
                opacity: 0.12 + (i % 3) * 0.04,
              }}
            />
          ))}
        </div>
      )}
    </>
  );
}

export default function CinematicIntro() {
  const reducedMotion  = useReducedMotion() ?? false;
  const videoRef       = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady]   = useState(false);
  const [showLogo,   setShowLogo]     = useState(false);
  const logoShownRef   = useRef(false);
  /* hasEverPlayedRef: prevents the observer from pausing during the initial
     hydration/load phase before the browser has rendered the first frame. */
  const hasEverPlayedRef = useRef(false);

  /* ── Reveal logo ────────────────────────────────────────────────────────── */
  const revealLogo = () => {
    if (!logoShownRef.current) {
      logoShownRef.current = true;
      setShowLogo(true);
    }
  };

  /* Fallback timer — fires if video never loads or is absent */
  useEffect(() => {
    if (reducedMotion) { revealLogo(); return; }
    const t = setTimeout(revealLogo, 1800);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  /* ── Video loop / pause via IntersectionObserver ────────────────────────
   *
   * Behaviour:
   *   • While intro is visible → video plays looped (loop attribute handles it)
   *   • When scrolled away     → pause to save resources
   *   • When scrolled back     → reset to frame 0 and play again from start
   *
   * hasEverPlayedRef prevents the observer's "not intersecting" branch from
   * firing during the initial hydration cycle (before the page is painted),
   * which would call pause() before the video has had a chance to start.
   *
   * Initial autoplay is handled by onCanPlay (more reliable than autoPlay attr).
   */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          /* Re-entering viewport: restart from frame 0 and loop */
          if (hasEverPlayedRef.current) {
            video.currentTime = 0;
            video.play().catch(() => {});
          }
          /* If not yet played, onCanPlay handles the first play() call */
        } else {
          /* Leaving viewport — only pause after video has actually started */
          if (hasEverPlayedRef.current && !video.paused) {
            video.pause();
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(video);
    return () => observer.disconnect();
  }, [reducedMotion]);

  const skipToHomepage = () => {
    document.getElementById("homepage-start")?.scrollIntoView({
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <section
      className="relative flex items-center justify-center overflow-hidden"
      style={{ minHeight: "100svh", backgroundColor: "#1C1A18" }}
      aria-label="Lunocrete cinematic introduction"
    >
      <GrainAndLight reducedMotion={reducedMotion} />

      {/* ── Video ─────────────────────────────────────────────────────────── */}
      {!reducedMotion && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: "cover",
            objectPosition: "center center",
            zIndex: 2,
            opacity: videoReady ? 1 : 0,
            transition: "opacity 1s ease",
          }}
          /*
           * autoPlay is a browser hint; onCanPlay is the reliable trigger.
           * preload="auto" ensures enough data is buffered on first load so
           * autoplay (and our play() call) succeeds without requiring a scroll.
           */
          autoPlay
          muted
          playsInline
          loop
          preload="auto"
          aria-hidden="true"
          onCanPlay={() => {
            /* Primary play trigger on page load — more reliable than autoPlay attr */
            const v = videoRef.current;
            if (v) {
              v.play().catch(() => {
                /* Blocked by browser policy — fallback background handles atmosphere */
              });
            }
          }}
          onPlaying={() => {
            /* Video is rendering frames — reveal it and mark as started */
            hasEverPlayedRef.current = true;
            setVideoReady(true);
          }}
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (v?.duration && v.currentTime >= v.duration * 0.68) {
              revealLogo();
            }
          }}
          onError={() => {
            /* Video failed — fallback background handles atmosphere */
            if (process.env.NODE_ENV === "development") {
              console.warn("[CinematicIntro] video failed to load");
            }
          }}
        >
          <source src="/videos/lunocrete-intro.mp4" type="video/mp4" />
        </video>
      )}

      {/* Readability gradient — top and bottom of video */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background:
            "linear-gradient(to bottom, rgba(28,26,24,0.30) 0%, rgba(28,26,24,0) 18%, rgba(28,26,24,0) 55%, rgba(28,26,24,0.55) 82%, rgba(28,26,24,0.90) 100%)",
        }}
        aria-hidden="true"
      />

      {/*
       * ── Watermark cover ───────────────────────────────────────────────────
       * Covers the Kling AI watermark that appears at the very bottom of the
       * generated video. The gradient is fully opaque at the bottom edge so
       * any text/logo watermark is invisible. Looks intentional as a cinematic
       * lower-frame dark fade.
       */}
      <div
        className="absolute bottom-0 left-0 right-0 pointer-events-none"
        style={{
          zIndex: 4,
          height: "14%",
          background: "linear-gradient(to bottom, transparent 0%, rgba(28,26,24,0.85) 55%, #1C1A18 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Logo + tagline ─────────────────────────────────────────────────── */}
      <div className="relative flex flex-col items-center justify-center text-center px-6" style={{ zIndex: 5 }}>
        {(showLogo || reducedMotion) && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-5"
          >
            {/* Cropped logo — LUNOCRETE + LLP only, tagline strip removed.
                Original logo.png is preserved for header/footer. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo-intro.png"
              alt="Lunocrete LLP"
              width={1920}
              height={560}
              draggable={false}
              style={{
                width: "clamp(200px, 30vw, 380px)",
                height: "auto",
                objectFit: "contain",
                filter: "brightness(0) invert(1)",
                opacity: 0.95,
                /* Crisp on hi-DPI */
                imageRendering: "auto",
              }}
            />

            {/* Tagline — high contrast, legible over video */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 1 }}
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 400,
                letterSpacing: "0.30em",
                textTransform: "uppercase",
                fontSize: "0.68rem",
                /* Bright lunar grey — legible against any dark video frame */
                color: "#C8C6C0",
                textShadow: "0 1px 10px rgba(0,0,0,0.75), 0 0 30px rgba(0,0,0,0.4)",
              }}
            >
              Crafted on Earth&nbsp;&nbsp;·&nbsp;&nbsp;Designed for Space
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* ── Skip intro ─────────────────────────────────────────────────────── */}
      <button
        onClick={skipToHomepage}
        className="absolute top-[88px] right-6 md:right-10"
        style={{
          zIndex: 10,
          fontFamily: "var(--font-barlow-condensed), sans-serif",
          fontWeight: 400,
          letterSpacing: "0.25em",
          textTransform: "uppercase",
          fontSize: "0.6rem",
          color: "#6A6762",
          background: "transparent",
          border: "none",
          cursor: "pointer",
          padding: "0.5rem 0",
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          transition: "color 0.25s ease",
        }}
        aria-label="Skip intro and go to homepage"
        onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#A8A7A2"; }}
        onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "#6A6762"; }}
      >
        Skip
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
          <path d="M1 4H11M11 4L8 1M11 4L8 7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
          <line x1="13" y1="1" x2="13" y2="7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </button>

      {/* ── Scroll indicator ───────────────────────────────────────────────── */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ zIndex: 6 }}
        aria-hidden="true"
      >
        <span style={{
          fontFamily: "var(--font-barlow-condensed), sans-serif",
          fontWeight: 400,
          letterSpacing: "0.3em",
          textTransform: "uppercase",
          fontSize: "0.55rem",
          color: "#6A6762",
        }}>
          Scroll to explore
        </span>
        <div style={{ width: 1, height: 44, background: "#2A2724", position: "relative", overflow: "hidden" }}>
          {!reducedMotion && (
            <motion.div
              style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "50%", background: "#6A6762" }}
              animate={{ y: ["0%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
