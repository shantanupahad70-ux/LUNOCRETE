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

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-[#080808]" id="about" aria-labelledby="about-heading">
      <div className="container-site">
        <div ref={sectionRef}>
          {/* Vision block */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 mb-20">
            <div>
              <motion.p
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                className="label-track text-[#3A3A3A] mb-6"
              >
                08 — About
              </motion.p>
              <motion.h2
                id="about-heading"
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="heading-section text-[#E8E7E2] mb-8"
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
                  <p className="label-track text-[#3A3A3A] mb-3 text-[0.62rem]">Vision</p>
                  <p className="body-copy text-sm text-[#5A5A5A] leading-relaxed">
                    To sustainably integrate concrete into the design of spaces by combining
                    high-quality finishing, uncompromising strength and striking visual appeal.
                    Lunocrete helps architects and designers unlock the potential of concrete
                    across floors, walls and architectural elements without compromising
                    performance or design intent.
                  </p>
                </div>
                <div>
                  <p className="label-track text-[#3A3A3A] mb-3 text-[0.62rem]">Mission</p>
                  <p className="body-copy text-sm text-[#5A5A5A] leading-relaxed">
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

            {/* Moon mark and brand statement */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2, duration: 1 }}
              className="flex items-center justify-center"
            >
              <div className="text-center max-w-sm">
                {/* Large moon SVG */}
                <div className="relative w-48 h-48 mx-auto mb-8">
                  <svg viewBox="0 0 200 200" className="w-full h-full" aria-hidden="true">
                    <defs>
                      <radialGradient id="aboutMoonGrad" cx="38%" cy="32%" r="70%">
                        <stop offset="0%" stopColor="#C8C7C2" />
                        <stop offset="40%" stopColor="#7A7975" />
                        <stop offset="100%" stopColor="#1A1918" />
                      </radialGradient>
                      <clipPath id="aboutMoonClip">
                        <circle cx="100" cy="100" r="85" />
                      </clipPath>
                    </defs>
                    <circle cx="100" cy="100" r="85" fill="url(#aboutMoonGrad)" />
                    <circle cx="78" cy="72" r="16" fill="#1A1918" opacity="0.6" clipPath="url(#aboutMoonClip)" />
                    <circle cx="105" cy="55" r="10" fill="#1A1918" opacity="0.5" clipPath="url(#aboutMoonClip)" />
                    <circle cx="82" cy="108" r="11" fill="#1A1918" opacity="0.45" clipPath="url(#aboutMoonClip)" />
                    <circle cx="120" cy="90" r="8" fill="#1A1918" opacity="0.42" clipPath="url(#aboutMoonClip)" />
                    <ellipse cx="135" cy="100" rx="60" ry="85" fill="#080808" opacity="0.5" clipPath="url(#aboutMoonClip)" />
                    <circle cx="100" cy="100" r="85" fill="none" stroke="#C8C7C2" strokeWidth="0.5" opacity="0.2" />
                    {/* Orbital rings */}
                    <ellipse cx="100" cy="100" rx="120" ry="120" fill="none" stroke="#AEADA8" strokeWidth="0.4" opacity="0.15" />
                    <ellipse cx="100" cy="100" rx="145" ry="145" fill="none" stroke="#AEADA8" strokeWidth="0.3" opacity="0.08" />
                  </svg>
                </div>
                <p
                  className="heading-section text-[#2E2E2E] text-sm mb-3"
                  style={{ letterSpacing: "0.4em" }}
                >
                  CONCRETE · DESIGN · CRAFT
                </p>
                <p className="body-copy text-xs text-[#2E2E2E]">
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
            className="label-track text-[#3A3A3A] mb-10"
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
                className="border-t border-[#1C1C1C] pt-6"
              >
                <span className="text-[#3A3A3A] text-2xl mb-4 block" aria-hidden="true">
                  {value.icon}
                </span>
                <h3 className="heading-section text-[#E8E7E2] text-lg mb-3">{value.name}</h3>
                <p className="body-copy text-xs text-[#4A4A4A] leading-relaxed">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
