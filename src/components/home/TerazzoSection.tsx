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
      {/* Light terrazzo matrix */}
      <rect width="500" height="350" fill="#E4E0D8" />
      {/* Terrazzo chips — warm stone tones on light matrix */}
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
        const palettes = [
          { h: 0,   s: 0,  l: 55 + (i * 7) % 20 },  // white-grey marble
          { h: 20,  s: 5,  l: 35 + (i * 9) % 20 },  // warm grey stone
          { h: 30,  s: 8,  l: 60 + (i * 5) % 15 },  // buff limestone
          { h: 200, s: 8,  l: 50 + (i * 7) % 20 },  // blue-grey granite
          { h: 15,  s: 4,  l: 25 + (i * 11) % 18 }, // dark stone
        ];
        const p = palettes[i % 5];
        return (
          <ellipse
            key={i}
            cx={x} cy={y} rx={rx} ry={ry}
            fill={`hsl(${p.h}, ${p.s}%, ${p.l}%)`}
            stroke="#C8C4BC"
            strokeWidth="1.5"
            transform={`rotate(${rot} ${x} ${y})`}
          />
        );
      })}
      {/* Fine matrix particles */}
      {[...Array(60)].map((_, i) => (
        <circle
          key={`matrix-${i}`}
          cx={(i * 67 + 15) % 495}
          cy={(i * 53 + 20) % 345}
          r={0.8 + (i % 2) * 0.4}
          fill="#9A9692"
          opacity="0.5"
        />
      ))}
      {/* Polish highlight */}
      <rect x="0" y="0" width="500" height="4" fill="#FFFFFF" opacity="0.4" />
    </svg>
  );
}

export default function TerazzoSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section className="section-padding bg-[#F5F3EE]" id="terrazzo" aria-labelledby="terrazzo-heading">
      <div className="container-site">
        <div ref={sectionRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track mb-5"
          >
            06 — Terrazzo
          </motion.p>
          <motion.h2
            id="terrazzo-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-section text-[#1A1816]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Surfaces Shaped
            <br />
            <span className="text-[#9A9692]">by Matter</span>
          </motion.h2>
        </div>

        {/* Terrazzo visual */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.2, duration: 0.9 }}
          className="relative w-full aspect-[16/5] overflow-hidden mb-16 border border-[#D5D1C8]"
        >
          <TerazzoChipSVG />
          <div className="absolute inset-0 flex items-center justify-center">
            <p className="heading-display text-[#1A1816] opacity-10 text-6xl md:text-8xl">TERRAZZO</p>
          </div>
          <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
            <span className="label-track text-[0.58rem]">Chip composition visualisation</span>
            <span className="label-track text-[0.58rem]">Polished surface</span>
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
              className="border border-[#D5D1C8] p-7 hover:border-[#C5C1B8] transition-colors duration-300"
            >
              <p className="label-track text-[0.62rem] mb-4">{`0${i + 1}`}</p>
              <h3 className="heading-section text-[#1A1816] text-xl mb-4">{system.name}</h3>
              <p className="body-copy text-sm mb-5">{system.description}</p>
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
              className="label-track mb-6"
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
                  className="grid grid-cols-[6rem_1fr] gap-4 py-4 border-b border-[#D5D1C8]"
                >
                  <p className="heading-section text-sm text-[#1A1816]">{chip.name}</p>
                  <p className="body-copy text-xs">{chip.description}</p>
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
              className="label-track mb-6"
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
                  <span className="w-1 h-1 rounded-full bg-[#9A9692] flex-shrink-0" />
                  <span className="text-[#7A7672] text-sm font-light">{format}</span>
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
