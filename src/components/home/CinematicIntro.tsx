"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

/*
 * ── Asset paths ──────────────────────────────────────────────────────────────
 * Video:   /public/videos/lunocrete-intro.mp4   (primary)
 *          /public/videos/lunocrete-intro.webm  (optional, better compression)
 * Poster:  /public/images/lunocrete-intro-poster.jpg
 * Logo:    /public/logo.png  (PNG, 1920×780, used as HTML overlay — never
 *          ask the video generator to burn-in text/logo)
 * ─────────────────────────────────────────────────────────────────────────────
 * Video spec for final Higgsfield render:
 *   Duration  5–7 s   |  1920 × 1080  |  H.264 MP4  |  < 10 MB
 *   Content   Lunar / mineral surface with dramatic directional light.
 *             No text, no logo, no CG cartoon shapes.
 * ─────────────────────────────────────────────────────────────────────────────
 */

function GrainAndLight({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <>
      {/* Concrete grain — sets material character */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ zIndex: 1, opacity: 0.06 }}
        aria-hidden="true"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="introGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.72"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#introGrain)" />
        </svg>
      </div>

      {/* Directional light — centre-right, warm lunar grey */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 68% 72% at 62% 44%, rgba(80,72,62,0.38) 0%, rgba(28,26,24,0) 70%)",
        }}
        aria-hidden="true"
      />

      {/* Edge darkening — frames the frame */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 1,
          background:
            "radial-gradient(ellipse 100% 100% at 50% 50%, transparent 42%, rgba(10,9,8,0.65) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Very subtle star field — 8–10 dots, hardly visible */}
      {!reducedMotion && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ zIndex: 1 }}
          aria-hidden="true"
        >
          {[
            [12, 18], [28, 8], [74, 14], [88, 22], [6, 55],
            [92, 68], [18, 82], [66, 78], [45, 6], [80, 44],
          ].map(([x, y], i) => (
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
  const reducedMotion = useReducedMotion() ?? false;
  const videoRef      = useRef<HTMLVideoElement>(null);
  const [showLogo, setShowLogo]         = useState(false);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const logoShownRef  = useRef(false);

  /* Show logo: triggered by video timeline OR fallback timer */
  const revealLogo = () => {
    if (!logoShownRef.current) {
      logoShownRef.current = true;
      setShowLogo(true);
    }
  };

  /* Fallback timer — fires if video never starts or is absent */
  useEffect(() => {
    if (reducedMotion) { revealLogo(); return; }
    const t = setTimeout(revealLogo, 1500);
    return () => clearTimeout(t);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reducedMotion]);

  /* IntersectionObserver — pause video when scrolled out of view */
  useEffect(() => {
    const video = videoRef.current;
    if (!video || reducedMotion) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.05 }
    );

    observer.observe(video);
    video.play().catch(() => {});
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
      style={{
        minHeight: "100svh",
        backgroundColor: "#1C1A18",
      }}
      aria-label="Lunocrete cinematic introduction"
    >
      {/* Static fallback layers — always present, shown when video absent */}
      <GrainAndLight reducedMotion={reducedMotion} />

      {/* ── Video ──────────────────────────────────────────────────────────── */}
      {!reducedMotion && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full"
          style={{
            objectFit: "cover",
            objectPosition: "center center",
            zIndex: 2,
            opacity: videoPlaying ? 1 : 0,
            transition: "opacity 0.8s ease",
          }}
          autoPlay
          muted
          playsInline
          preload="metadata"
          aria-hidden="true"
          onPlaying={() => setVideoPlaying(true)}
          onTimeUpdate={() => {
            const v = videoRef.current;
            if (v?.duration && v.currentTime >= v.duration * 0.68) {
              revealLogo();
            }
          }}
          onError={(e) => {
            if (process.env.NODE_ENV === "development") {
              console.error("[CinematicIntro] video error", e);
            }
          }}
        >
          {/* WebM source is optional — only add if /public/videos/lunocrete-intro.webm exists */}
          <source src="/videos/lunocrete-intro.mp4" type="video/mp4" />
        </video>
      )}

      {/* Readability gradient over video */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background:
            "linear-gradient(to bottom, rgba(28,26,24,0.25) 0%, rgba(28,26,24,0) 30%, rgba(28,26,24,0) 65%, rgba(28,26,24,0.45) 100%)",
        }}
        aria-hidden="true"
      />

      {/* ── Logo + tagline ──────────────────────────────────────────────────── */}
      <div
        className="relative flex flex-col items-center justify-center text-center px-6"
        style={{ zIndex: 5 }}
      >
        {(showLogo || reducedMotion) && (
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center gap-6"
          >
            {/* Official logo PNG — white version via CSS filter */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logo.png"
              alt="Lunocrete LLP"
              width={1920}
              height={780}
              draggable={false}
              style={{
                width: "clamp(180px, 28vw, 360px)",
                height: "auto",
                objectFit: "contain",
                filter: "brightness(0) invert(1)",
                opacity: 0.92,
              }}
            />

            {/* Tagline */}
            <motion.p
              initial={reducedMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.55, duration: 1 }}
              style={{
                fontFamily: "var(--font-barlow-condensed), sans-serif",
                fontWeight: 400,
                letterSpacing: "0.32em",
                textTransform: "uppercase",
                fontSize: "0.65rem",
                color: "#6A6762",
              }}
            >
              Crafted on Earth&nbsp;&nbsp;·&nbsp;&nbsp;Designed for Space
            </motion.p>
          </motion.div>
        )}
      </div>

      {/* ── Skip intro ──────────────────────────────────────────────────────── */}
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
          color: "#4A4742",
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
        onMouseEnter={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#9A9692")}
        onMouseLeave={(e) => ((e.currentTarget as HTMLButtonElement).style.color = "#4A4742")}
      >
        Skip
        <svg width="14" height="8" viewBox="0 0 14 8" fill="none" aria-hidden="true">
          <path
            d="M1 4H11M11 4L8 1M11 4L8 7"
            stroke="currentColor"
            strokeWidth="1"
            strokeLinecap="round"
          />
          <line x1="13" y1="1" x2="13" y2="7" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
        </svg>
      </button>

      {/* ── Scroll indicator ────────────────────────────────────────────────── */}
      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        style={{ zIndex: 5 }}
        aria-hidden="true"
      >
        <span
          style={{
            fontFamily: "var(--font-barlow-condensed), sans-serif",
            fontWeight: 400,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            fontSize: "0.55rem",
            color: "#4A4742",
          }}
        >
          Scroll to explore
        </span>
        <div
          style={{
            width: 1,
            height: 44,
            background: "#2A2724",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {!reducedMotion && (
            <motion.div
              style={{
                position: "absolute",
                top: 0,
                left: 0,
                width: "100%",
                height: "50%",
                background: "#6A6762",
              }}
              animate={{ y: ["0%", "200%"] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: "linear" }}
            />
          )}
        </div>
      </div>
    </section>
  );
}
