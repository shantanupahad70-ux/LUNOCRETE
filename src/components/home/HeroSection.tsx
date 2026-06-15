"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

/*
 * ── Moon photograph ────────────────────────────────────────────────────────────
 * Place a high-resolution lunar photograph at:
 *   /public/images/lunocrete-moon-hero.jpg
 *
 * Recommended: NASA Lunar Reconnaissance Orbiter imagery or equivalent.
 * Minimum 2400 × 1600 px. Show the moon disc or lunar surface with strong
 * directional lighting, deep shadow and realistic crater/mineral texture.
 * No cartoon outlines — the photograph must carry the entire visual weight.
 *
 * When the file is absent the section falls back to the atmospheric gradient
 * background with no shapes or circles visible.
 * ─────────────────────────────────────────────────────────────────────────────
 */
/*
 * MoonPhoto — right-side editorial image for the hero.
 * Place a high-resolution lunar photograph at /public/images/lunocrete-moon-hero.jpg.
 *
 * Preloads via JS Image() before adding any <img> to the DOM.
 * This prevents Safari from ever displaying a broken-image placeholder icon,
 * because the <img> element is only mounted once the file is confirmed to exist.
 */
function MoonPhoto() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.onload  = () => setReady(true);
    img.onerror = () => { /* file absent — hero background handles atmosphere */ };
    img.src = "/images/lunocrete-moon-hero.jpg";
  }, []);

  if (!ready) return null;

  return (
    <div
      className="absolute right-0 top-0 bottom-0 pointer-events-none"
      style={{ width: "58%", zIndex: 1 }}
      aria-hidden="true"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/lunocrete-moon-hero.jpg"
        alt=""
        className="absolute inset-0 w-full h-full"
        style={{
          objectFit: "cover",
          objectPosition: "center center",
          maskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 15%, rgba(0,0,0,0.7) 32%, black 55%)",
          WebkitMaskImage:
            "linear-gradient(to right, transparent 0%, rgba(0,0,0,0.25) 15%, rgba(0,0,0,0.7) 32%, black 55%)",
        }}
        draggable={false}
      />
    </div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  /* Track scroll progress relative to this section (0 = top of viewport, 1 = fully off-screen).
     Using target+offset so the parallelx / fade work regardless of page position. */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const contentY    = useTransform(scrollYProgress, [0, 1], [0, -60]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  return (
    <section
      id="homepage-start"
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
      style={{ backgroundColor: "#1C1A18" }}
      aria-label="Lunocrete hero"
    >
      {/* Concrete grain — always present, sets the material character of the background */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.055]"
        style={{ zIndex: 0 }}
        aria-hidden="true"
      >
        <svg className="w-full h-full">
          <filter id="heroGrain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.68"
              numOctaves="4"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#heroGrain)" />
        </svg>
      </div>

      {/* Subtle right-side luminance — suggests a light source behind the moon */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 0,
          background:
            "radial-gradient(ellipse at 78% 42%, rgba(72,64,54,0.45) 0%, rgba(28,26,24,0) 62%)",
        }}
        aria-hidden="true"
      />

      {/* Moon photograph — right-side editorial image.
          Renders only when /public/images/lunocrete-moon-hero.jpg exists.
          Preloads via JS Image() so no broken-image icon is ever shown. */}
      <MoonPhoto />

      {/* Readability gradient — left-weighted; ensures text legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          zIndex: 3,
          background:
            "linear-gradient(105deg, rgba(28,26,24,0.86) 0%, rgba(28,26,24,0.60) 42%, rgba(28,26,24,0.12) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Hero copy */}
      <motion.div
        style={{ opacity: heroOpacity, y: contentY, zIndex: 4 }}
        className="relative container-site pt-32 pb-20 md:pt-0 md:pb-0"
      >
        <div className="max-w-[600px]">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="label-track-lt mb-8"
          >
            Architectural Concrete Surfaces
          </motion.p>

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

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.15, duration: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link href="/collections" className="btn-primary-dk">
              Explore Collections
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path
                  d="M8.5 1L13 5M13 5L8.5 9M13 5H1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
              </svg>
            </Link>
            <Link href="/contact?type=sample" className="btn-ghost-dk">
              Request a Sample
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path
                  d="M8.5 1L13 5M13 5L8.5 9M13 5H1"
                  stroke="currentColor"
                  strokeWidth="1.2"
                  strokeLinecap="round"
                />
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
        style={{ zIndex: 4 }}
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
