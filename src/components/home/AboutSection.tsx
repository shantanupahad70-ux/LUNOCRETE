"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const values = [
  {
    name: "Innovation",
    description:
      "Pioneering advanced precast and finishing techniques to unlock concrete's full design potential.",
    icon: "◈",
  },
  {
    name: "Craftsmanship",
    description:
      "Maintaining an obsessive focus on colour, detailing, texture and finish across every element we produce.",
    icon: "◎",
  },
  {
    name: "Collaboration",
    description:
      "Working closely with architects and designers to translate ideas into buildable material solutions.",
    icon: "◇",
  },
  {
    name: "Reliability",
    description:
      "Delivering consistent quality, dependable performance and carefully controlled production.",
    icon: "◉",
  },
];

/* Architectural material mark — replaces the cartoon moon */
function MaterialMark() {
  return (
    <div className="relative w-52 h-52 mx-auto mb-8">
      <svg viewBox="0 0 210 210" className="w-full h-full" aria-hidden="true">
        <defs>
          <radialGradient id="markGrad" cx="38%" cy="34%" r="70%">
            <stop offset="0%"   stopColor="#D8D4CC" />
            <stop offset="55%"  stopColor="#C0BDB5" />
            <stop offset="100%" stopColor="#A8A5A0" />
          </radialGradient>
          <clipPath id="markClip">
            <circle cx="105" cy="105" r="88" />
          </clipPath>
        </defs>

        {/* Outer precision ring */}
        <circle cx="105" cy="105" r="100" fill="none" stroke="#C8C4BC" strokeWidth="0.6" opacity="0.5" />
        <circle cx="105" cy="105" r="93"  fill="none" stroke="#C8C4BC" strokeWidth="0.3" opacity="0.3" />

        {/* Concrete slab face */}
        <circle cx="105" cy="105" r="88" fill="url(#markGrad)" />

        {/* Aggregate cross-section */}
        <g clipPath="url(#markClip)">
          {[
            [55, 75, 14, 11, 25],  [90, 55, 10, 8, 140], [130, 70, 16, 13, 60],
            [165, 85, 11, 9, 200], [45, 125, 12, 9, 80],  [80, 110, 8, 6, 160],
            [120, 100, 13, 10, 290],[155, 120, 9, 7, 30],  [175, 150, 13, 10, 120],
            [60, 155, 14, 11, 200],[100, 150, 10, 8, 340], [140, 155, 12, 9, 100],
            [75, 180, 9, 7, 250],  [115, 175, 11, 8, 50],  [150, 175, 8, 6, 185],
          ].map(([cx, cy, rx, ry, rot], i) => (
            <ellipse
              key={i}
              cx={cx} cy={cy} rx={rx} ry={ry}
              fill={`hsl(${22 + (i * 9) % 16}, ${4 + (i % 4)}%, ${48 + (i * 7) % 22}%)`}
              stroke="#B8B4AC"
              strokeWidth="1"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}

          {/* Fine matrix */}
          {[...Array(30)].map((_, i) => (
            <circle
              key={`f-${i}`}
              cx={((i * 67) % 170) + 20}
              cy={((i * 113 + 40) % 170) + 20}
              r={0.8 + (i % 2) * 0.4}
              fill="#8A8782"
              opacity="0.6"
            />
          ))}

          {/* Polish sheen */}
          <ellipse cx="68" cy="65" rx="80" ry="60" fill="#FFFFFF" opacity="0.1" />
        </g>

        {/* Rim */}
        <circle cx="105" cy="105" r="88" fill="none" stroke="#B8B4AC" strokeWidth="0.8" opacity="0.5" />
      </svg>
    </div>
  );
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-[#F5F3EE]" id="about" aria-labelledby="about-heading">
      <div className="container-site">
        <div ref={sectionRef}>
          {/* Vision block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                className="label-track mb-6"
              >
                08 — About
              </motion.p>
              <motion.h2
                id="about-heading"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="heading-section text-[#1A1816] mb-8"
                style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
              >
                Lunocrete LLP
              </motion.h2>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="space-y-5"
              >
                <div>
                  <p className="label-track text-[0.62rem] mb-3">Vision</p>
                  <p className="body-copy text-sm leading-relaxed">
                    To sustainably integrate concrete into the design of spaces by combining
                    high-quality finishing, uncompromising strength and striking visual appeal.
                    Lunocrete helps architects and designers unlock the potential of concrete
                    across floors, walls and architectural elements without compromising
                    performance or design intent.
                  </p>
                </div>
                <div>
                  <p className="label-track text-[0.62rem] mb-3">Mission</p>
                  <p className="body-copy text-sm leading-relaxed">
                    We craft and deliver premium precast solutions — from terrazzo tiles to urban
                    furniture — with an emphasis on precision finishing, structural durability and
                    aesthetic excellence for architects, designers and forward-looking urban projects.
                  </p>
                </div>
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 }}
                className="mt-8"
              >
                <Link href="/about" className="btn-ghost">
                  Learn More
                  <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                    <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                  </svg>
                </Link>
              </motion.div>
            </div>

            {/* Material mark + brand tagline */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 1 }}
              className="flex items-center justify-center"
            >
              <div className="text-center max-w-sm">
                <MaterialMark />
                <p
                  className="heading-section text-[#9A9692] text-sm mb-3"
                  style={{ letterSpacing: "0.4em" }}
                >
                  CONCRETE · DESIGN · CRAFT
                </p>
                <p className="body-copy text-xs text-[#B8B4AC]">
                  Crafted on Earth. Designed for Space.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Values */}
          <hr className="rule-line mb-14" />
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.1 }}
            className="label-track mb-10"
          >
            Core Values
          </motion.p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, i) => (
              <motion.div
                key={value.name}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.15 + i * 0.08 }}
                className="border-t border-[#D5D1C8] pt-6"
              >
                <span className="text-[#9A9692] text-2xl mb-4 block" aria-hidden="true">
                  {value.icon}
                </span>
                <h3 className="heading-section text-[#1A1816] text-lg mb-3">{value.name}</h3>
                <p className="body-copy text-xs leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
