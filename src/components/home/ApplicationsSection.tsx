"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const applications = [
  {
    id: "floors",
    name: "Floors",
    description:
      "Large-format concrete and terrazzo floors in residential, commercial and hospitality environments. Consistent aggregate, controlled colour and appropriate surface protection.",
    svgIcon: (
      <path d="M4 18h16M4 14h16M4 10h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    id: "walls",
    name: "Walls & Facades",
    description:
      "Interior wall cladding and exterior facade applications. Concrete tiles and precast panels delivering textural depth to vertical surfaces.",
    svgIcon: (
      <>
        <rect x="4" y="4" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="13" y="4" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="4" y="13" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="13" y="13" width="7" height="7" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
  },
  {
    id: "hospitality",
    name: "Hospitality",
    description:
      "Hotels, restaurants and hospitality spaces where material character defines the guest experience. Polished terrazzo, honed concrete and feature wall applications.",
    svgIcon: (
      <path d="M12 3v18M5 7h14M5 17h14M5 12h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    id: "landscape",
    name: "Landscape",
    description:
      "External pavers, pool surrounds, coping, garden furniture and landscape elements. Exposed aggregate finishes and structural durability for outdoor environments.",
    svgIcon: (
      <>
        <circle cx="12" cy="10" r="4" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 14v7M8 21h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    id: "staircases",
    name: "Staircases",
    description:
      "Precast stair treads and risers in matching aggregate and finish to tile collections. Architectural consistency from floor level through to vertical circulation.",
    svgIcon: (
      <path d="M4 20h4v-4h4v-4h4v-4h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    id: "furniture",
    name: "Urban Furniture",
    description:
      "Benches, planters and bespoke precast elements for public, commercial and landscape settings. Structural concrete with refined surface character.",
    svgIcon: (
      <>
        <path d="M4 14h16v4H4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 14V10M18 14V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
];

export default function ApplicationsSection() {
  const [active, setActive] = useState("floors");
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const current = applications.find((a) => a.id === active) || applications[0];

  return (
    <section className="section-padding bg-[#080808]" id="applications" aria-labelledby="applications-heading">
      <div className="container-site">
        <div ref={sectionRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track text-[#3A3A3A] mb-5"
          >
            05 — Applications
          </motion.p>
          <motion.h2
            id="applications-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-section text-[#E8E7E2]"
            style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
          >
            Concrete in Context
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Application list */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-2 gap-3">
            {applications.map((app, i) => (
              <motion.button
                key={app.id}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07 }}
                onClick={() => setActive(app.id)}
                className={`flex flex-col items-start gap-3 p-5 border text-left transition-all duration-300 group ${
                  active === app.id
                    ? "border-[#3A3A3A] bg-[#111111]"
                    : "border-[#1C1C1C] hover:border-[#2A2A2A] hover:bg-[#0E0E0E]"
                }`}
                aria-pressed={active === app.id}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                  <g
                    className={`transition-colors duration-200 ${
                      active === app.id ? "text-[#AEADA8]" : "text-[#3A3A3A] group-hover:text-[#5A5A5A]"
                    }`}
                  >
                    {app.svgIcon}
                  </g>
                </svg>
                <span
                  className={`heading-section text-base transition-colors duration-200 ${
                    active === app.id ? "text-[#E8E7E2]" : "text-[#3A3A3A] group-hover:text-[#5A5A5A]"
                  }`}
                >
                  {app.name}
                </span>
              </motion.button>
            ))}
          </div>

          {/* Application detail */}
          <div className="lg:pl-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
              >
                {/* Visual placeholder */}
                <div className="relative aspect-[4/3] img-placeholder mb-6 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <svg viewBox="0 0 200 150" className="w-32 h-24 opacity-15" aria-hidden="true">
                      <rect width="200" height="150" fill="#252525" />
                      <g className="text-[#AEADA8]">
                        {current.svgIcon}
                      </g>
                    </svg>
                  </div>
                  <div className="absolute top-4 left-4">
                    <span className="label-track text-[0.58rem] text-[#2E2E2E]">Application visualisation</span>
                  </div>
                  <div className="absolute bottom-4 right-4">
                    <span className="label-track text-[0.58rem] text-[#2E2E2E]">Image coming soon</span>
                  </div>
                </div>

                <h3 className="heading-section text-[#E8E7E2] text-2xl mb-4">{current.name}</h3>
                <p className="body-copy text-sm text-[#5A5A5A] leading-relaxed">{current.description}</p>

                <div className="mt-6">
                  <a href="/contact?type=project" className="btn-ghost">
                    Discuss a Project
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                      <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                    </svg>
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
