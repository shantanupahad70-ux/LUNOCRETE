"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";

function MoonSphere() {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Orbital rings */}
      <div
        className="absolute rounded-full border border-white/5"
        style={{ width: "130%", height: "130%", animation: "rotate 80s linear infinite" }}
      />
      <div
        className="absolute rounded-full border border-white/[0.03]"
        style={{ width: "160%", height: "160%", animation: "rotate 120s linear infinite reverse" }}
      />

      {/* Moon SVG */}
      <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="moonHeroGrad" cx="35%" cy="30%" r="70%" gradientUnits="objectBoundingBox">
            <stop offset="0%" stopColor="#D8D7D2" />
            <stop offset="30%" stopColor="#A8A79F" />
            <stop offset="65%" stopColor="#6A6965" />
            <stop offset="100%" stopColor="#1A1918" />
          </radialGradient>
          <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="60%" stopColor="transparent" />
            <stop offset="100%" stopColor="#AEADA820" />
          </radialGradient>
          <filter id="craterShadow" x="-20%" y="-20%" width="140%" height="140%">
            <feDropShadow dx="1" dy="1" stdDeviation="2" floodColor="#000000" floodOpacity="0.6" />
          </filter>
          <clipPath id="moonCircle">
            <circle cx="200" cy="200" r="180" />
          </clipPath>
        </defs>

        {/* Glow halo */}
        <circle cx="200" cy="200" r="195" fill="url(#moonGlow)" opacity="0.4" />

        {/* Moon body */}
        <circle cx="200" cy="200" r="180" fill="url(#moonHeroGrad)" />

        {/* Craters — sized to feel like lunar surface */}
        <g clipPath="url(#moonCircle)" filter="url(#craterShadow)">
          <circle cx="155" cy="140" r="36" fill="#1C1B19" opacity="0.7" />
          <circle cx="155" cy="140" r="30" fill="#2A2926" opacity="0.6" />
          <circle cx="148" cy="133" r="8" fill="#D0CFCA" opacity="0.08" />

          <circle cx="215" cy="100" r="22" fill="#1C1B19" opacity="0.6" />
          <circle cx="215" cy="100" r="17" fill="#2A2926" opacity="0.5" />

          <circle cx="170" cy="220" r="26" fill="#1C1B19" opacity="0.58" />
          <circle cx="170" cy="220" r="20" fill="#282725" opacity="0.5" />

          <circle cx="255" cy="175" r="18" fill="#1C1B19" opacity="0.55" />
          <circle cx="255" cy="175" r="13" fill="#262523" opacity="0.48" />

          <circle cx="135" cy="275" r="20" fill="#1C1B19" opacity="0.5" />
          <circle cx="260" cy="260" r="14" fill="#1C1B19" opacity="0.45" />
          <circle cx="190" cy="300" r="10" fill="#1C1B19" opacity="0.40" />
          <circle cx="300" cy="140" r="16" fill="#1C1B19" opacity="0.42" />
          <circle cx="120" cy="190" r="12" fill="#1C1B19" opacity="0.40" />
          <circle cx="310" cy="240" r="8" fill="#1C1B19" opacity="0.35" />
          <circle cx="230" cy="310" r="12" fill="#1C1B19" opacity="0.38" />
        </g>

        {/* Terminator — dark side shadow */}
        <ellipse cx="270" cy="200" rx="130" ry="180" fill="#080808" opacity="0.55" clipPath="url(#moonCircle)" />

        {/* Rim light */}
        <circle cx="200" cy="200" r="180" fill="none" stroke="#C8C7C2" strokeWidth="0.6" opacity="0.25" />

        {/* Subtle atmosphere glow on lit side */}
        <ellipse cx="130" cy="200" rx="60" ry="180" fill="#FFFFFF" opacity="0.02" clipPath="url(#moonCircle)" />
      </svg>
    </div>
  );
}

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);
  const { scrollY } = useScroll();
  const moonY = useTransform(scrollY, [0, 800], [0, -100]);
  const heroOpacity = useTransform(scrollY, [0, 600], [1, 0]);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden bg-[#080808]"
      aria-label="Lunocrete hero"
    >
      {/* Background — deep space gradient */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse at 70% 50%, #1A1A18 0%, #0E0E0C 35%, #080808 70%)",
          }}
        />
        {/* Subtle grid */}
        <div className="grid-overlay opacity-60" />
        {/* Star field dots */}
        {mounted && (
          <svg className="absolute inset-0 w-full h-full" aria-hidden="true">
            {[...Array(80)].map((_, i) => {
              const x = (((i * 137.5) % 100)).toFixed(1);
              const y = (((i * 89.3 + 30) % 100)).toFixed(1);
              const r = (0.5 + (i % 3) * 0.4).toFixed(1);
              const op = (0.15 + (i % 5) * 0.08).toFixed(2);
              return (
                <circle key={i} cx={`${x}%`} cy={`${y}%`} r={r} fill="#AEADA8" opacity={op} />
              );
            })}
          </svg>
        )}
      </div>

      {/* Moon — large, atmospheric, right-side */}
      <motion.div
        style={{ y: moonY }}
        className="absolute right-[-5%] md:right-[-2%] lg:right-[2%] top-1/2 -translate-y-1/2 w-[55vw] max-w-[700px] min-w-[300px] opacity-80 pointer-events-none"
        aria-hidden="true"
      >
        <MoonSphere />
      </motion.div>

      {/* Hero content */}
      <motion.div
        style={{ opacity: heroOpacity }}
        className="relative z-10 container-site pt-28 pb-20 md:pt-0 md:pb-0"
      >
        <div className="max-w-[640px]">
          {/* Pre-label */}
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="label-track text-[#5A5A5A] mb-8"
          >
            Architectural Concrete Surfaces
          </motion.p>

          {/* Main heading */}
          <div className="clip-reveal">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.4, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="heading-display text-[#F0EFE9] leading-[0.92]"
              style={{ fontSize: "clamp(3.5rem, 9vw, 8.5rem)" }}
            >
              Crafted
              <br />
              <span className="text-[#5A5A5A]">on Earth.</span>
              <br />
              Designed
              <br />
              <span className="text-[#5A5A5A]">for Space.</span>
            </motion.h1>
          </div>

          {/* Body copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.9 }}
            className="body-copy mt-8 mb-10 max-w-[440px] text-[#7A7975]"
          >
            Architectural concrete surfaces shaped through aggregate, pigment,
            pressure and precision. For floors, walls and elements that endure.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-wrap gap-4 items-center"
          >
            <Link href="/collections" className="btn-primary">
              Explore Collections
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </Link>
            <Link href="/contact?type=sample" className="btn-ghost">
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
      >
        <span className="label-track text-[#3A3A3A] text-[0.58rem]">Scroll</span>
        <div className="w-px h-12 relative overflow-hidden bg-[#2A2A2A]">
          <motion.div
            className="absolute top-0 left-0 w-full bg-[#7A7975]"
            animate={{ y: ["0%", "200%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            style={{ height: "50%" }}
          />
        </div>
      </motion.div>

      {/* Coordinate overlay — subtle lunar reference */}
      {mounted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 1 }}
          className="absolute bottom-8 right-8 hidden lg:block"
          aria-hidden="true"
        >
          <p className="font-mono text-[0.58rem] text-[#2E2E2E] tracking-wider leading-loose">
            LAT 00°·00′·00″ N<br />
            LON 00°·00′·00″ E<br />
            ALT — LUNAR SURFACE
          </p>
        </motion.div>
      )}
    </section>
  );
}
