"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const materialStats = [
  { label: "Surface Finishes", value: "05", unit: "options" },
  { label: "Tile Geometries", value: "06+", unit: "shapes" },
  { label: "Terrazzo Systems", value: "02", unit: "matrix types" },
  { label: "Chip Categories", value: "04+", unit: "aggregate types" },
];

export default function MaterialIntro() {
  const sectionRef = useRef<HTMLElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const inView = useInView(textRef, { once: true, margin: "-80px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section
      ref={sectionRef}
      className="relative section-padding bg-[#0C0C0C] overflow-hidden"
      id="material-intro"
      aria-labelledby="intro-heading"
    >
      {/* Subtle texture background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-[-10%] opacity-[0.03]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 800 800" className="w-full h-full">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.75" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </motion.div>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left — text */}
          <div ref={textRef}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="label-track text-[#3A3A3A] mb-7"
            >
              01 — Material
            </motion.p>

            <motion.h2
              id="intro-heading"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#E8E7E2] mb-8"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
            >
              Concrete
              <br />
              <span className="text-[#4A4A4A]">Beyond Construction</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-5"
            >
              <p className="body-copy">
                Lunocrete transforms concrete from a structural material into a precise architectural
                surface. Through proprietary aggregate-based mixes, controlled pigmentation and
                multi-stage finishing, we create products that combine lasting strength with
                visual depth.
              </p>
              <p className="body-copy text-[#4A4A4A]">
                Each surface begins as a material decision — aggregate selection, pigment
                concentration, casting method, curing conditions. The finish is the end of
                a process, not a coating applied over it.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10"
            >
              <a href="#collections" className="btn-ghost">
                View Collections
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </a>
            </motion.div>
          </div>

          {/* Right — stats + visual */}
          <div>
            {/* Concrete aggregate visualisation */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square max-w-sm mx-auto mb-10"
            >
              <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
                <defs>
                  <radialGradient id="aggregateGrad" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#2A2A28" />
                    <stop offset="100%" stopColor="#111110" />
                  </radialGradient>
                </defs>
                <rect width="400" height="400" fill="url(#aggregateGrad)" />
                {/* Aggregate particles — concrete cross-section */}
                {[
                  [60, 80, 22], [130, 60, 15], [200, 90, 28], [280, 70, 18], [340, 100, 20],
                  [40, 160, 18], [100, 200, 25], [170, 150, 20], [240, 170, 30], [310, 160, 16],
                  [370, 200, 22], [60, 280, 24], [140, 310, 18], [210, 270, 26], [290, 290, 20],
                  [360, 310, 15], [90, 350, 20], [180, 360, 14], [260, 350, 22], [330, 370, 18],
                  [350, 40, 12], [30, 40, 14], [170, 30, 10],
                ].map(([x, y, r], i) => (
                  <ellipse
                    key={i}
                    cx={x}
                    cy={y}
                    rx={r}
                    ry={r * 0.82}
                    fill={`hsl(${30 + (i * 7) % 20}, ${3 + (i % 5)}%, ${22 + (i * 13) % 28}%)`}
                    stroke="#080808"
                    strokeWidth="1.5"
                    transform={`rotate(${(i * 37) % 360} ${x} ${y})`}
                  />
                ))}
                {/* Fine matrix */}
                {[...Array(40)].map((_, i) => {
                  const x = ((i * 73) % 390) + 5;
                  const y = ((i * 113 + 50) % 390) + 5;
                  return (
                    <circle key={`f-${i}`} cx={x} cy={y} r={2 + (i % 3)} fill="#1E1E1C" opacity="0.7" />
                  );
                })}
                {/* Polished surface reflection at top */}
                <rect x="0" y="0" width="400" height="8" fill="#C8C7C2" opacity="0.08" />
              </svg>

              {/* Label overlay */}
              <div className="absolute bottom-3 right-3">
                <span className="label-track text-[0.55rem] text-[#3A3A3A]">
                  Cross-section visualisation
                </span>
              </div>
            </motion.div>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-5">
              {materialStats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.7 }}
                  className="border-t border-[#2A2A2A] pt-4"
                >
                  <p className="heading-display text-[#E8E7E2] text-3xl mb-1">{stat.value}</p>
                  <p className="label-track text-[0.6rem] text-[#4A4A4A] mb-0.5">{stat.unit}</p>
                  <p className="text-[#3A3A3A] text-xs font-light">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
