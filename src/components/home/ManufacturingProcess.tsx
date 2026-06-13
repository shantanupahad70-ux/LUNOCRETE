"use client";

import { useRef, useState } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";

const steps = [
  {
    step: "01",
    title: "Material Selection",
    description:
      "Aggregates, pigments and mineral additions are selected for each product line. Particle size, density and colour contribution are evaluated before mix development begins.",
  },
  {
    step: "02",
    title: "Mix Development",
    description:
      "Proprietary cementitious blends are developed for each surface direction. Water-cement ratio, admixture levels and aggregate proportion are refined through trial casting.",
  },
  {
    step: "03",
    title: "Casting",
    description:
      "Mixed concrete is placed into precision-machined moulds under controlled conditions. Vibration and compaction ensure a dense, void-minimised surface.",
  },
  {
    step: "04",
    title: "Curing",
    description:
      "Controlled curing conditions support consistent strength development. Time, temperature and humidity are monitored across the curing cycle.",
  },
  {
    step: "05",
    title: "Surface Refinement",
    description:
      "Multi-stage grinding, honing and polishing — or controlled aggregate exposure — develops the final surface character. Each pass refines texture and colour depth.",
  },
  {
    step: "06",
    title: "Inspection",
    description:
      "Every element is reviewed for colour consistency, surface quality and dimensional accuracy before leaving the production environment.",
  },
  {
    step: "07",
    title: "Protection",
    description:
      "Appropriate surface protection systems are applied based on intended application, finish type and installation environment.",
  },
  {
    step: "08",
    title: "Delivery",
    description:
      "Carefully packed and labelled for project delivery. Installation guidance and care documentation accompany each order.",
  },
];

export default function ManufacturingProcess() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const inView = useInView(headingRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const lineWidth = useTransform(scrollYProgress, [0.15, 0.85], ["0%", "100%"]);

  return (
    <section
      ref={sectionRef}
      className="section-padding bg-[#0C0C0C] overflow-hidden"
      id="process"
      aria-labelledby="process-heading"
    >
      <div className="container-site">
        {/* Header */}
        <div ref={headingRef} className="mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track text-[#3A3A3A] mb-5"
          >
            04 — Process
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              id="process-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#E8E7E2]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              From Aggregate
              <br />
              <span className="text-[#4A4A4A]">to Architecture</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="body-copy max-w-xs text-sm text-[#5A5A5A]"
            >
              Eight stages of material development, from raw selection
              to finished architectural element.
            </motion.p>
          </div>
        </div>

        {/* Desktop — horizontal timeline */}
        <div className="hidden lg:block">
          {/* Progress line */}
          <div className="relative h-px bg-[#1C1C1C] mb-12">
            <motion.div
              className="absolute left-0 top-0 h-full bg-[#3A3A3A]"
              style={{ width: lineWidth }}
            />
          </div>

          {/* Step items */}
          <div className="grid grid-cols-8 gap-4">
            {steps.map((s, i) => (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.6 }}
                className={`cursor-pointer group`}
                onClick={() => setActiveStep(i)}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full mb-4 transition-all duration-300 ${
                    activeStep === i ? "bg-[#AEADA8] scale-125" : "bg-[#2E2E2E] group-hover:bg-[#4A4A4A]"
                  }`}
                />
                <p
                  className={`font-mono text-[0.6rem] tracking-widest mb-2 transition-colors duration-200 ${
                    activeStep === i ? "text-[#7A7975]" : "text-[#2E2E2E]"
                  }`}
                >
                  {s.step}
                </p>
                <p
                  className={`heading-section text-sm transition-colors duration-200 ${
                    activeStep === i ? "text-[#E8E7E2]" : "text-[#3A3A3A] group-hover:text-[#5A5A5A]"
                  }`}
                >
                  {s.title}
                </p>
              </motion.div>
            ))}
          </div>

          {/* Expanded description */}
          <motion.div
            key={activeStep}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-10 p-8 border border-[#1C1C1C] max-w-2xl"
          >
            <p className="heading-section text-[#E8E7E2] text-xl mb-3">{steps[activeStep].title}</p>
            <p className="body-copy text-sm text-[#5A5A5A] leading-relaxed">
              {steps[activeStep].description}
            </p>
          </motion.div>
        </div>

        {/* Mobile — vertical list */}
        <div className="lg:hidden space-y-0">
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, x: -20 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.05 + i * 0.06, duration: 0.6 }}
              className="grid grid-cols-[3rem_1fr] gap-4 py-6 border-b border-[#1C1C1C]"
            >
              <div>
                <p className="font-mono text-[0.62rem] text-[#3A3A3A] tracking-widest">{s.step}</p>
              </div>
              <div>
                <p className="heading-section text-[#E8E7E2] text-base mb-2">{s.title}</p>
                <p className="body-copy text-sm text-[#4A4A4A]">{s.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
