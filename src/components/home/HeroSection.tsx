"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

/*
 * ── Hero video ────────────────────────────────────────────────────────────────
 * Drop the Higgsfield video at:
 *   /public/videos/lunocrete-hero.mp4
 *   /public/videos/lunocrete-hero.webm   (preferred for web)
 *   /public/videos/lunocrete-hero-poster.jpg  (first-frame fallback image)
 *
 * Recommended spec: 1920×1080, 5–10 s, muted, no audio track, loop.
 * MP4: H.264 + AAC, ~8–12 Mbps.  WebM: VP9 + Opus, ~4–6 Mbps.
 * Both files are loaded lazily and will not block page rendering.
 * ─────────────────────────────────────────────────────────────────────────────
 */
function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.play().catch(() => {/* autoplay blocked — static poster shown */});
  }, []);

  return (
    <>
      <video
        ref={videoRef}
        className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-1000 ${
          loaded ? "opacity-100" : "opacity-0"
        }`}
        autoPlay
        muted
        loop
        playsInline
        poster="/videos/lunocrete-hero-poster.jpg"
        preload="none"
        aria-hidden="true"
        onCanPlayThrough={() => setLoaded(true)}
      >
        <source src="/videos/lunocrete-hero.webm" type="video/webm" />
        <source src="/videos/lunocrete-hero.mp4"  type="video/mp4" />
      </video>

      {/* Static fallback — shown until video loads or if video files aren't present */}
      {!loaded && <MaterialFallback />}
    </>
  );
}

/*
 * Material fallback visual — shown before video loads or when no video is supplied.
 * Suggests a concrete/mineral surface cross-section. Not a cartoon moon.
 */
function MaterialFallback() {
  return (
    <div
      className="absolute inset-0"
      aria-hidden="true"
      style={{
        background:
          "radial-gradient(ellipse at 65% 45%, #2A2724 0%, #1C1A18 45%, #141210 100%)",
      }}
    >
      {/* Concrete grain texture */}
      <svg className="absolute inset-0 w-full h-full opacity-[0.06]" aria-hidden="true">
        <filter id="heroGrain">
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter="url(#heroGrain)" />
      </svg>

      {/* Right-side material swatch — concrete aggregate cross-section in a circle */}
      <div className="absolute right-[-6%] md:right-[0%] lg:right-[3%] top-1/2 -translate-y-1/2 w-[52vw] max-w-[640px] min-w-[280px] opacity-90 pointer-events-none">
        <svg viewBox="0 0 600 600" className="w-full h-full" aria-hidden="true">
          <defs>
            {/* Concrete surface gradient — warm stone, not space */}
            <radialGradient id="slabGrad" cx="38%" cy="35%" r="72%" gradientUnits="objectBoundingBox">
              <stop offset="0%"   stopColor="#4A4642" />
              <stop offset="35%"  stopColor="#32302E" />
              <stop offset="75%"  stopColor="#221F1C" />
              <stop offset="100%" stopColor="#141210" />
            </radialGradient>

            {/* Directional sheen — upper-left polish highlight */}
            <radialGradient id="sheenGrad" cx="25%" cy="20%" r="55%">
              <stop offset="0%"   stopColor="#C8C4BC" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#C8C4BC" stopOpacity="0"    />
            </radialGradient>

            <clipPath id="slabCircle">
              <circle cx="300" cy="300" r="270" />
            </clipPath>
          </defs>

          {/* Outer thin ring — precision geometry, not a planet ring */}
          <circle cx="300" cy="300" r="290" fill="none" stroke="#4A4642" strokeWidth="0.6" opacity="0.3" />

          {/* Slab body */}
          <circle cx="300" cy="300" r="270" fill="url(#slabGrad)" />

          {/* Aggregate particles — concrete cross-section */}
          <g clipPath="url(#slabCircle)">
            {/* Large aggregates */}
            {[
              [130, 160, 38, 30, 22], [220, 110, 28, 22, 75], [315, 145, 42, 33, 140],
              [430, 120, 32, 26, 200], [510, 180, 26, 20, 310], [90, 270, 34, 27, 45],
              [180, 240, 24, 19, 165], [280, 290, 38, 30, 245], [390, 260, 30, 24, 120],
              [490, 240, 28, 22, 340], [540, 320, 22, 17, 60], [130, 370, 36, 28, 195],
              [230, 400, 28, 22, 280], [340, 380, 40, 32, 30], [450, 370, 26, 20, 150],
              [510, 430, 30, 24, 220], [170, 480, 24, 19, 90], [290, 470, 34, 27, 170],
              [400, 490, 26, 20, 255], [80, 450, 20, 16, 315], [70, 160, 22, 17, 135],
              [560, 280, 20, 16, 200], [350, 200, 18, 14, 310], [200, 330, 20, 16, 85],
              [460, 480, 22, 17, 130],
            ].map(([cx, cy, rx, ry, rot], i) => {
              const hue  = [22, 28, 15, 30, 20][i % 5];
              const sat  = [4, 6, 3, 7, 5][i % 5];
              const lit  = [28 + (i * 9) % 24, 22 + (i * 13) % 20, 32 + (i * 7) % 18, 18 + (i * 11) % 22, 25 + (i * 17) % 20][i % 5];
              return (
                <ellipse
                  key={i}
                  cx={cx} cy={cy} rx={rx} ry={ry}
                  fill={`hsl(${hue}, ${sat}%, ${lit}%)`}
                  stroke="#141210"
                  strokeWidth="1.5"
                  transform={`rotate(${rot} ${cx} ${cy})`}
                />
              );
            })}

            {/* Fine matrix particles */}
            {[...Array(80)].map((_, i) => (
              <circle
                key={`f-${i}`}
                cx={((i * 73 + 30) % 540) + 30}
                cy={((i * 113 + 60) % 540) + 30}
                r={1.5 + (i % 3) * 0.7}
                fill={`hsl(25, 4%, ${20 + (i % 7) * 3}%)`}
                opacity="0.75"
              />
            ))}

            {/* Polish highlight — directional sheen from upper-left */}
            <ellipse cx="180" cy="150" rx="220" ry="180" fill="url(#sheenGrad)" />

            {/* Surface edge — polished top edge line */}
            <rect x="30" y="30" width="540" height="3" fill="#C8C4BC" opacity="0.12" clipPath="url(#slabCircle)" />
          </g>

          {/* Precision outer rim — thin architectural line */}
          <circle cx="300" cy="300" r="270" fill="none" stroke="#6A6762" strokeWidth="0.8" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY }    = useScroll();
  const contentY       = useTransform(scrollY, [0, 700], [0, -60]);
  const heroOpacity    = useTransform(scrollY, [0, 600], [1, 0]);
  const swatchY        = useTransform(scrollY, [0, 800], [0, -80]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#1C1A18" }}
      aria-label="Lunocrete hero"
    >
      {/* Video / static material fallback */}
      <HeroVideo />

      {/* Dark overlay — ensures text readability over video */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(105deg, rgba(28,26,24,0.82) 0%, rgba(28,26,24,0.60) 50%, rgba(28,26,24,0.20) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Parallax material swatch (only visible in static fallback; hidden by video) */}
      <motion.div
        style={{ y: swatchY }}
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      />

      {/* Hero copy */}
      <motion.div
        style={{ opacity: heroOpacity, y: contentY }}
        className="relative z-10 container-site pt-32 pb-20 md:pt-0 md:pb-0"
      >
        <div className="max-w-[600px]">
          {/* Pre-label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="label-track-lt mb-8"
          >
            Architectural Concrete Surfaces
          </motion.p>

          {/* Headline */}
          <div className="clip-reveal">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.45, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="heading-display text-[#E8E6E0] leading-[0.94]"
              style={{ fontSize: "clamp(3rem, 7.5vw, 7rem)" }}
            >
              Crafted
              <br />
              <span className="text-[#6A6762]">on Earth.</span>
              <br />
              Designed
              <br />
              <span className="text-[#6A6762]">for Space.</span>
            </motion.h1>
          </div>

          {/* Body */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.95, duration: 0.9 }}
            className="mt-8 mb-10 max-w-[420px] font-light leading-relaxed text-[#9A9692]"
            style={{ fontSize: "clamp(0.88rem, 1.05vw, 1rem)" }}
          >
            Concrete tiles, terrazzo and precast elements shaped through aggregate,
            pigment and precision finishing. For architects and designers who
            require surfaces that endure.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link href="/collections" className="btn-primary-dk">
              Explore Collections
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </Link>
            <Link href="/contact?type=sample" className="btn-ghost-dk">
              Request a Sample
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        aria-hidden="true"
      >
        <span className="label-track-lt text-[0.56rem]">Scroll</span>
        <div className="w-px h-10 relative overflow-hidden bg-[#2A2724]">
          <motion.div
            className="absolute top-0 left-0 w-full bg-[#6A6762]"
            animate={{ y: ["0%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            style={{ height: "50%" }}
          />
        </div>
      </motion.div>
    </section>
  );
}
