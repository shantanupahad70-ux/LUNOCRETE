"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import { surfaceFinishes } from "@/data/finishes";
import Link from "next/link";

function FinishTextureSVG({ id, isActive }: { id: string; isActive: boolean }) {
  const opacity = isActive ? 1 : 0.4;

  const textures: Record<string, React.ReactNode> = {
    standard: (
      // Uniform matte surface
      <>
        {[...Array(8)].map((_, row) =>
          [...Array(8)].map((_, col) => (
            <rect
              key={`${row}-${col}`}
              x={col * 50}
              y={row * 50}
              width="49"
              height="49"
              fill={`hsl(0, 0%, ${18 + ((row + col) % 4) * 1.5}%)`}
            />
          ))
        )}
        <rect width="400" height="400" fill="#C8C7C2" opacity="0.03" />
      </>
    ),
    travertine: (
      // Linear veining texture
      <>
        <rect width="400" height="400" fill="#1E1C18" />
        {[20, 60, 100, 140, 180, 220, 260, 300, 340, 380].map((y, i) => (
          <path
            key={i}
            d={`M0 ${y + (i % 3) * 4} Q100 ${y - 8 + (i % 5) * 3} 200 ${y + 4} Q300 ${y + 10 - (i % 4) * 2} 400 ${y + (i % 2) * 6}`}
            stroke={`hsl(${30 + i * 2}, 8%, ${28 + (i % 4) * 4}%)`}
            strokeWidth={2 + (i % 3)}
            fill="none"
            opacity="0.6"
          />
        ))}
        <rect width="400" height="400" fill="#C9B899" opacity="0.03" />
      </>
    ),
    limestone: (
      // Fine close texture
      <>
        <rect width="400" height="400" fill="#1C1B18" />
        {[...Array(200)].map((_, i) => {
          const x = (i * 53) % 400;
          const y = (i * 79 + 20) % 400;
          return (
            <circle key={i} cx={x} cy={y} r={1 + (i % 2) * 0.5} fill="#3A3A36" opacity="0.5" />
          );
        })}
      </>
    ),
    luna: (
      // Coarse aggregate — most textural
      <>
        <rect width="400" height="400" fill="#181816" />
        {[
          [60, 80, 22], [130, 60, 15], [200, 90, 28], [280, 70, 18], [340, 100, 20],
          [40, 160, 18], [100, 200, 25], [170, 150, 20], [240, 170, 30], [310, 160, 16],
          [60, 280, 24], [140, 310, 18], [210, 270, 26], [290, 290, 20],
          [360, 310, 15], [90, 350, 20], [180, 360, 14], [260, 350, 22], [330, 370, 18],
          [350, 40, 12], [30, 40, 14], [170, 30, 10], [320, 230, 19], [380, 180, 13],
          [50, 230, 16], [150, 120, 11], [380, 80, 17],
        ].map(([x, y, r], i) => (
          <ellipse
            key={i}
            cx={x} cy={y} rx={r} ry={r * 0.78}
            fill={`hsl(${20 + (i * 11) % 25}, ${4 + (i % 5)}%, ${18 + (i * 9) % 22}%)`}
            stroke="#0A0A09"
            strokeWidth="2"
            transform={`rotate(${(i * 37) % 180} ${x} ${y})`}
          />
        ))}
      </>
    ),
    vintage: (
      // Aged warm surface
      <>
        <rect width="400" height="400" fill="#1C1A16" />
        {[...Array(30)].map((_, i) => {
          const x1 = (i * 83) % 400;
          const y1 = (i * 61 + 10) % 400;
          const x2 = x1 + 40 + (i % 60);
          const y2 = y1 + 20 + (i % 40);
          return (
            <line
              key={i}
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={`hsl(${30 + (i % 10) * 3}, ${6 + (i % 4)}%, ${22 + (i % 6) * 3}%)`}
              strokeWidth={0.8 + (i % 3) * 0.4}
              opacity="0.5"
            />
          );
        })}
        {[...Array(80)].map((_, i) => (
          <circle
            key={`v-${i}`}
            cx={(i * 71) % 400}
            cy={(i * 53 + 40) % 400}
            r={1 + (i % 3) * 0.7}
            fill={`hsl(${28 + (i % 8) * 3}, 8%, ${20 + (i % 8) * 2.5}%)`}
            opacity="0.6"
          />
        ))}
        <rect width="400" height="400" fill="#C9B090" opacity="0.025" />
      </>
    ),
  };

  return (
    <svg viewBox="0 0 400 400" className="w-full h-full" style={{ opacity }} aria-hidden="true">
      {textures[id] || textures.standard}
      {/* Surface highlight */}
      <rect x="0" y="0" width="400" height="6" fill="#F0EFE9" opacity={isActive ? 0.06 : 0.02} />
    </svg>
  );
}

export default function SurfaceFinishes() {
  const [activeFinish, setActiveFinish] = useState("luna");
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  const current = surfaceFinishes.find((f) => f.id === activeFinish) || surfaceFinishes[0];

  return (
    <section className="section-padding bg-[#080808]" id="finishes" aria-labelledby="finishes-heading">
      <div className="container-site">
        <div ref={sectionRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track text-[#3A3A3A] mb-5"
          >
            03 — Surface Finishes
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              id="finishes-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#E8E7E2]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              Five Surface Directions
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="body-copy max-w-sm text-sm text-[#5A5A5A]"
            >
              Each finish defines a different material language — from uniform matte to coarse
              aggregate exposure.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — finish selector */}
          <div>
            <div className="space-y-0">
              {surfaceFinishes.map((finish, i) => (
                <motion.button
                  key={finish.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.1 + i * 0.07, duration: 0.6 }}
                  onClick={() => setActiveFinish(finish.id)}
                  className={`w-full flex items-start gap-5 py-5 border-b text-left transition-all duration-300 group ${
                    activeFinish === finish.id
                      ? "border-[#3A3A3A]"
                      : "border-[#1C1C1C] hover:border-[#2A2A2A]"
                  }`}
                  aria-pressed={activeFinish === finish.id}
                >
                  {/* Index */}
                  <span
                    className={`font-mono text-[0.6rem] tracking-widest pt-1 transition-colors duration-200 ${
                      activeFinish === finish.id ? "text-[#7A7975]" : "text-[#2E2E2E]"
                    }`}
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>

                  {/* Name + description */}
                  <div className="flex-1">
                    <p
                      className={`heading-section text-lg md:text-xl transition-colors duration-200 ${
                        activeFinish === finish.id ? "text-[#F0EFE9]" : "text-[#4A4A4A] group-hover:text-[#7A7975]"
                      }`}
                    >
                      {finish.name}
                    </p>
                    <AnimatePresence>
                      {activeFinish === finish.id && (
                        <motion.p
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.35 }}
                          className="body-copy text-sm text-[#5A5A5A] mt-2 overflow-hidden"
                        >
                          {finish.description}
                        </motion.p>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Characteristics */}
                  <div className="hidden md:flex flex-wrap gap-1.5 max-w-[160px] justify-end">
                    {activeFinish === finish.id &&
                      finish.characteristics.map((c) => (
                        <motion.span
                          key={c}
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="tag"
                        >
                          {c}
                        </motion.span>
                      ))}
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-8">
              <Link href="/finishes" className="btn-ghost">
                View All Finishes
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Right — texture preview */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="sticky top-24"
          >
            <div className="relative aspect-square overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeFinish}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                >
                  <FinishTextureSVG id={activeFinish} isActive={true} />
                </motion.div>
              </AnimatePresence>

              {/* Overlay labels */}
              <div className="absolute inset-0 pointer-events-none">
                <div className="absolute top-4 left-4">
                  <span className="label-track text-[0.58rem] text-[#3A3A3A]">Surface texture — enlarged</span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between">
                  <span className="heading-section text-[#E8E7E2] text-2xl">{current.name}</span>
                  <span className="label-track text-[0.58rem] text-[#3A3A3A]">Visual representation</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
