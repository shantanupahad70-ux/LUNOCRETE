"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const materialStats = [
  { label: "Surface Finishes",   value: "05",  unit: "options"        },
  { label: "Tile Geometries",    value: "06+", unit: "shapes"         },
  { label: "Terrazzo Systems",   value: "02",  unit: "matrix types"   },
  { label: "Chip Categories",    value: "04+", unit: "aggregate types" },
];

export default function MaterialIntro() {
  const textRef = useRef<HTMLDivElement>(null);
  const inView  = useInView(textRef, { once: true, margin: "-80px" });

  return (
    <section
      className="relative section-padding bg-[#F5F3EE] overflow-hidden"
      id="material-intro"
      aria-labelledby="intro-heading"
    >
      {/* Subtle concrete grain */}
      <div className="absolute inset-0 opacity-[0.025] pointer-events-none" aria-hidden="true">
        <svg className="w-full h-full">
          <filter id="introGrain">
            <feTurbulence type="fractalNoise" baseFrequency="0.68" numOctaves="4" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#introGrain)" />
        </svg>
      </div>

      <div className="container-site relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Left — text */}
          <div ref={textRef}>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6 }}
              className="label-track mb-7"
            >
              01 — Material
            </motion.p>

            <motion.h2
              id="intro-heading"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#1A1816] mb-8"
              style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}
            >
              Concrete
              <br />
              <span className="text-[#7A7672]">Beyond Construction</span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="space-y-5"
            >
              <p className="body-copy">
                Lunocrete transforms concrete from a structural material into a precise
                architectural surface. Through proprietary aggregate-based mixes, controlled
                pigmentation and multi-stage finishing, we create products that combine
                lasting strength with visual depth.
              </p>
              <p className="body-copy text-[#9A9692]">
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

          {/* Right — aggregate visualisation + stats */}
          <div>
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.2, duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square max-w-sm mx-auto mb-10 border border-[#D5D1C8]"
            >
              {/* Concrete cross-section SVG */}
              <svg viewBox="0 0 400 400" className="w-full h-full" aria-hidden="true">
                <defs>
                  <radialGradient id="slabLightGrad" cx="40%" cy="38%" r="65%">
                    <stop offset="0%"   stopColor="#E4E0D8" />
                    <stop offset="100%" stopColor="#C8C4BC" />
                  </radialGradient>
                </defs>
                <rect width="400" height="400" fill="url(#slabLightGrad)" />

                {/* Aggregate particles — warm stone tones on light bg */}
                {[
                  [60, 80, 22], [130, 60, 15], [200, 90, 28], [280, 70, 18], [340, 100, 20],
                  [40, 160, 18], [100, 200, 25], [170, 150, 20], [240, 170, 30], [310, 160, 16],
                  [370, 200, 22], [60, 280, 24], [140, 310, 18], [210, 270, 26], [290, 290, 20],
                  [360, 310, 15], [90, 350, 20], [180, 360, 14], [260, 350, 22], [330, 370, 18],
                  [350, 40, 12], [30, 40, 14], [170, 30, 10],
                ].map(([x, y, r], i) => (
                  <ellipse
                    key={i}
                    cx={x} cy={y} rx={r} ry={r * 0.82}
                    fill={`hsl(${28 + (i * 7) % 18}, ${5 + (i % 4)}%, ${58 + (i * 11) % 24}%)`}
                    stroke="#B8B4AC"
                    strokeWidth="1"
                    transform={`rotate(${(i * 37) % 360} ${x} ${y})`}
                  />
                ))}
                {/* Fine matrix */}
                {[...Array(40)].map((_, i) => (
                  <circle
                    key={`f-${i}`}
                    cx={((i * 73) % 390) + 5}
                    cy={((i * 113 + 50) % 390) + 5}
                    r={1.5 + (i % 3) * 0.5}
                    fill="#9A9692"
                    opacity="0.45"
                  />
                ))}
                {/* Polish sheen */}
                <rect x="0" y="0" width="400" height="5" fill="#FFFFFF" opacity="0.35" />
              </svg>

              <div className="absolute bottom-2 right-3">
                <span className="label-track text-[0.52rem]">Cross-section visualisation</span>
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
                  className="border-t border-[#D5D1C8] pt-4"
                >
                  <p className="heading-display text-[#1A1816] text-3xl mb-1">{stat.value}</p>
                  <p className="label-track text-[0.6rem] mb-0.5">{stat.unit}</p>
                  <p className="text-[#7A7672] text-xs font-light">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
