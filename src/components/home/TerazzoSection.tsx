"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const systems = [
  {
    id: "cementitious",
    name: "Cementitious Terrazzo",
    description:
      "Traditional white or grey cement matrix with selected aggregate chips. Polished to a smooth surface revealing depth, colour variation and aggregate movement. Suitable for floors and internal applications.",
    characteristics: ["Polished or honed finish", "Broad colour range", "Floor and wall application", "Classic material history"],
  },
  {
    id: "epoxy",
    name: "Epoxy Terrazzo",
    description:
      "Resin-based matrix providing enhanced flexibility and thinner section capability. Suitable for environments requiring high chemical or moisture resistance. Polished to a high-lustre finish.",
    characteristics: ["Thin-set capable", "High chemical resistance", "Strong visual clarity", "Interior application"],
  },
];

const chipCategories = [
  { name: "Marble Chips", description: "Carrara, Bianco, mixed marble aggregate in fine, medium and Venetian chip sizes." },
  { name: "Natural Stone", description: "Granite, limestone, basalt and selected natural stone in various gradations." },
  { name: "Recycled Glass", description: "Colour-selected recycled glass aggregate. Adds translucency and visual movement to the mix." },
  { name: "Fine Aggregate Blends", description: "Sub-3mm blends for close-textured surfaces with controlled colour field." },
  { name: "Medium Chip Blends", description: "3–8mm aggregate combinations for balanced pattern and colour depth." },
  { name: "Venetian-style Blends", description: "Large-format aggregate chips following traditional Venetian terrazzo proportions." },
];

const formats = [
  "Small-format tiles",
  "Large-format tiles",
  "Slabs",
  "Bespoke elements",
  "Custom architectural applications",
];

function TerazzoChipSVG() {
  return (
    <svg viewBox="0 0 500 350" className="w-full h-full" aria-hidden="true">
      <rect width="500" height="350" fill="#1A1917" />
      {/* Terrazzo chips */}
      {[
        [40, 40, 28, 22, 15], [100, 70, 20, 16, 280], [170, 30, 35, 26, 60], [240, 60, 22, 18, 140],
        [310, 40, 30, 24, 200], [380, 70, 18, 15, 320], [440, 35, 25, 20, 80],
        [30, 120, 32, 25, 170], [90, 150, 18, 14, 240], [155, 110, 26, 20, 30],
        [225, 135, 34, 27, 100], [295, 115, 20, 16, 190], [360, 140, 28, 22, 260],
        [430, 110, 24, 19, 340], [60, 210, 30, 23, 50], [130, 230, 22, 17, 150],
        [200, 200, 36, 28, 220], [275, 225, 20, 15, 290], [345, 205, 26, 20, 10],
        [415, 220, 32, 25, 120], [50, 290, 24, 19, 200], [120, 310, 18, 14, 280],
        [195, 280, 28, 22, 350], [265, 305, 34, 27, 70], [335, 285, 22, 17, 140],
        [405, 300, 26, 20, 210], [455, 265, 18, 14, 300],
        // Fine chips
        [75, 95, 8, 6, 45], [145, 180, 6, 5, 130], [215, 90, 9, 7, 210],
        [285, 175, 7, 5, 290], [355, 95, 8, 6, 15], [420, 175, 9, 7, 95],
        [165, 255, 6, 5, 175], [235, 175, 8, 6, 255], [305, 255, 7, 5, 335],
        [375, 175, 9, 7, 55], [445, 255, 6, 5, 135],
      ].map(([x, y, rx, ry, rot], i) => {
        const hue = [0, 15, 30, 200, 210][i % 5];
        const sat = [0, 0, 5, 0, 0][i % 5];
        const lit = [40 + (i * 7) % 30, 25 + (i * 11) % 25, 35 + (i * 13) % 30, 55 + (i * 9) % 20, 20 + (i * 17) % 20][i % 5];
        return (
          <ellipse
            key={i}
            cx={x} cy={y} rx={rx} ry={ry}
            fill={`hsl(${hue}, ${sat}%, ${lit}%)`}
            stroke="#080808"
            strokeWidth="1.5"
            transform={`rotate(${rot} ${x} ${y})`}
          />
        );
      })}
      {/* Matrix fill between chips */}
      {[...Array(60)].map((_, i) => (
        <circle
          key={`matrix-${i}`}
          cx={(i * 67 + 15) % 495}
          cy={(i * 53 + 20) % 345}
          r={1 + (i % 2)}
          fill="#252520"
          opacity="0.8"
        />
      ))}
      {/* Polish highlight */}
      <rect x="0" y="0" width="500" height="5" fill="#F0EFE9" opacity="0.05" />
      <rect x="0" y="0" width="5" height="350" fill="#F0EFE9" opacity="0.03" />
    </svg>
  );
}

export default function TerazzoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-[#0A0A0A]" id="terrazzo" aria-labelledby="terrazzo-heading">
      <div className="container-site">
        <div ref={sectionRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track text-[#3A3A3A] mb-5"
          >
            06 — Terrazzo
          </motion.p>
          <motion.h2
            id="terrazzo-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-section text-[#E8E7E2]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Surfaces Shaped
            <br />
            <span className="text-[#4A4A4A]">by Matter</span>
          </motion.h2>
        </div>

        {/* Terrazzo visual */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="relative w-full aspect-[16/5] overflow-hidden mb-16"
        >
          <TerazzoChipSVG />
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <p className="heading-display text-[#E8E7E2] opacity-60 text-6xl md:text-8xl">TERRAZZO</p>
            </div>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <span className="label-track text-[0.58rem] text-[#2E2E2E]">Chip composition visualisation</span>
            <span className="label-track text-[0.58rem] text-[#2E2E2E]">Polished surface</span>
          </div>
        </motion.div>

        {/* Systems */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {systems.map((system, i) => (
            <motion.div
              key={system.id}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.7 }}
              className="border border-[#1C1C1C] p-7 hover:border-[#2A2A2A] transition-colors duration-300"
            >
              <p className="label-track text-[0.62rem] text-[#3A3A3A] mb-4">{`0${i + 1}`}</p>
              <h3 className="heading-section text-[#E8E7E2] text-xl mb-4">{system.name}</h3>
              <p className="body-copy text-sm text-[#5A5A5A] mb-5">{system.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {system.characteristics.map((c) => (
                  <span key={c} className="tag">{c}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Chip options + formats */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Chip categories */}
          <div className="lg:col-span-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="label-track text-[#3A3A3A] mb-6"
            >
              Aggregate Options
            </motion.p>
            <div className="space-y-0">
              {chipCategories.map((chip, i) => (
                <motion.div
                  key={chip.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.45 + i * 0.06 }}
                  className="grid grid-cols-[6rem_1fr] gap-4 py-4 border-b border-[#1C1C1C]"
                >
                  <p className="heading-section text-sm text-[#3A3A3A]">{chip.name}</p>
                  <p className="body-copy text-xs text-[#4A4A4A]">{chip.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Formats */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.4 }}
              className="label-track text-[#3A3A3A] mb-6"
            >
              Available Formats
            </motion.p>
            <ul className="space-y-3 mb-8">
              {formats.map((format, i) => (
                <motion.li
                  key={format}
                  initial={{ opacity: 0, x: -10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.05 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-1 h-1 rounded-full bg-[#3A3A3A] flex-shrink-0" />
                  <span className="text-[#5A5A5A] text-sm font-light">{format}</span>
                </motion.li>
              ))}
            </ul>
            <Link href="/collections/terrazzo" className="btn-ghost">
              Explore Terrazzo
              <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
