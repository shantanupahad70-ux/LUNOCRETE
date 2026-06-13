"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";

const capabilities = [
  "Bespoke aggregate combinations",
  "Custom pigment development",
  "Surface texture specification",
  "Non-standard dimensions",
  "Geometric and sculptural forms",
  "Project-specific mould design",
  "Integrated precast elements",
  "Sample programme for architects",
];

export default function CustomDesignCTA() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });

  return (
    <section
      className="relative section-padding overflow-hidden"
      id="custom"
      aria-labelledby="custom-heading"
      style={{ background: "linear-gradient(135deg, #111111 0%, #0E0E0E 100%)" }}
    >
      {/* Background geometry */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
        <svg viewBox="0 0 1440 600" className="w-full h-full opacity-[0.04]" preserveAspectRatio="xMidYMid slice">
          <circle cx="1200" cy="300" r="400" fill="none" stroke="#AEADA8" strokeWidth="1" />
          <circle cx="1200" cy="300" r="280" fill="none" stroke="#AEADA8" strokeWidth="0.5" />
          <circle cx="1200" cy="300" r="150" fill="none" stroke="#AEADA8" strokeWidth="0.5" />
          <line x1="800" y1="0" x2="1600" y2="600" stroke="#AEADA8" strokeWidth="0.5" />
          <line x1="800" y1="600" x2="1600" y2="0" stroke="#AEADA8" strokeWidth="0.5" />
        </svg>
      </div>

      <div className="container-site relative z-10">
        <div ref={sectionRef} className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              className="label-track text-[#3A3A3A] mb-6"
            >
              07 — Custom Design
            </motion.p>

            <motion.h2
              id="custom-heading"
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#E8E7E2] mb-8"
              style={{ fontSize: "clamp(2rem, 5vw, 4.5rem)" }}
            >
              Develop a
              <br />
              <span className="text-gradient">Custom Surface</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="body-copy text-sm text-[#5A5A5A] mb-8 max-w-md"
            >
              We work closely with architects, interior designers and project consultants to
              develop surfaces that exist only for their project. From initial material
              conversation through to production delivery.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.5, duration: 0.7 }}
              className="flex flex-wrap gap-4"
            >
              <Link href="/custom" className="btn-primary">
                Start a Conversation
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </Link>
              <Link href="/contact?type=project" className="btn-outline">
                Discuss a Project
              </Link>
            </motion.div>
          </div>

          {/* Right — capabilities list */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.2 }}
              className="label-track text-[#3A3A3A] mb-6"
            >
              Capabilities
            </motion.p>
            <div className="grid grid-cols-1 gap-0">
              {capabilities.map((cap, i) => (
                <motion.div
                  key={cap}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.25 + i * 0.06 }}
                  className="flex items-center gap-4 py-3.5 border-b border-[#1C1C1C]"
                >
                  <span className="w-5 h-px bg-[#3A3A3A] flex-shrink-0" />
                  <span className="text-[#5A5A5A] text-sm font-light">{cap}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
