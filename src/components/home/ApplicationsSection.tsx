"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";

/*
 * Application imagery
 * ─────────────────────────────────────────────────────────────────────────────
 * Place architectural photographs at:
 *   /public/images/applications/floors.jpg
 *   /public/images/applications/walls.jpg
 *   /public/images/applications/hospitality.jpg
 *   /public/images/applications/landscape.jpg
 *   /public/images/applications/staircases.jpg
 *   /public/images/applications/furniture.jpg
 *
 * Recommended: 1600 × 1200 px minimum, JPEG quality 85+.
 * When a file is absent the slot shows an elegant gradient placeholder.
 * ─────────────────────────────────────────────────────────────────────────────
 */

const applications = [
  {
    id: "floors",
    name: "Floors",
    description:
      "Large-format concrete and terrazzo floors in residential, commercial and hospitality environments. Consistent aggregate, controlled colour and appropriate surface protection.",
    imageSrc: "/images/applications/floors.jpg",
    svgIcon: (
      <path d="M4 18h16M4 14h16M4 10h16" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    id: "walls",
    name: "Walls & Facades",
    description:
      "Interior wall cladding and exterior facade applications. Concrete tiles and precast panels delivering textural depth to vertical surfaces.",
    imageSrc: "/images/applications/walls.jpg",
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
    imageSrc: "/images/applications/hospitality.jpg",
    svgIcon: (
      <path d="M12 3v18M5 7h14M5 17h14M5 12h14" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    id: "landscape",
    name: "Landscape",
    description:
      "External pavers, pool surrounds, coping, garden furniture and landscape elements. Exposed aggregate finishes and structural durability for outdoor environments.",
    imageSrc: "/images/applications/landscape.jpg",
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
    imageSrc: "/images/applications/staircases.jpg",
    svgIcon: (
      <path d="M4 20h4v-4h4v-4h4v-4h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    id: "furniture",
    name: "Urban Furniture",
    description:
      "Benches, planters and bespoke precast elements for public, commercial and landscape settings. Structural concrete with refined surface character.",
    imageSrc: "/images/applications/furniture.jpg",
    svgIcon: (
      <>
        <path d="M4 14h16v4H4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 14V10M18 14V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
];

/* ── AppImage ────────────────────────────────────────────────────────────────
 * Preloads via JS Image() before mounting any <img> element.
 * When the file is absent, shows a textured concrete-tone gradient.
 * This prevents broken-image icons in all browsers.
 */
function AppImage({
  src,
  alt,
  svgIcon,
}: {
  src: string;
  alt: string;
  svgIcon: React.ReactNode;
}) {
  const [state, setState] = useState<"loading" | "ready" | "absent">("loading");

  useEffect(() => {
    setState("loading");
    const img = new window.Image();
    img.onload  = () => setState("ready");
    img.onerror = () => setState("absent");
    img.src = src;
    return () => { img.onload = null; img.onerror = null; };
  }, [src]);

  return (
    <div
      className="relative aspect-[4/3] mb-6 overflow-hidden border border-[#D5D1C8]"
      style={{
        background:
          state === "ready"
            ? "#1A1816" /* behind the photo while it loads */
            : "linear-gradient(135deg, #DDD9D1 0%, #C8C5BC 50%, #D4D1C8 100%)",
      }}
    >
      {/* Grain texture on placeholder */}
      {state !== "ready" && (
        <div className="absolute inset-0 opacity-[0.07] pointer-events-none" aria-hidden="true">
          <svg className="w-full h-full">
            <filter id="appGrain">
              <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="4" stitchTiles="stitch" />
              <feColorMatrix type="saturate" values="0" />
            </filter>
            <rect width="100%" height="100%" filter="url(#appGrain)" />
          </svg>
        </div>
      )}

      {/* Actual photo — mounted only when confirmed to exist */}
      {state === "ready" && (
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={src}
          alt={alt}
          className="absolute inset-0 w-full h-full"
          style={{ objectFit: "cover", objectPosition: "center" }}
          draggable={false}
        />
      )}

      {/* Overlay gradient for both states — darkens bottom for label legibility */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            state === "ready"
              ? "linear-gradient(to bottom, transparent 55%, rgba(28,26,24,0.55) 100%)"
              : "linear-gradient(to bottom, transparent 60%, rgba(200,197,188,0.4) 100%)",
        }}
        aria-hidden="true"
      />

      {/* Placeholder icon — visible only when image is absent */}
      {state !== "ready" && (
        <div className="absolute inset-0 flex items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 24 24" className="w-8 h-8 text-[#A8A4A0]" fill="none">
            {svgIcon}
          </svg>
        </div>
      )}

      {/* Category label */}
      <div className="absolute top-4 left-4 pointer-events-none">
        <span
          className="label-track text-[0.57rem]"
          style={{ color: state === "ready" ? "rgba(200,198,192,0.8)" : undefined }}
        >
          Application
        </span>
      </div>

      {/* "Image coming soon" — only when absent */}
      {state === "absent" && (
        <div className="absolute bottom-4 right-4 pointer-events-none">
          <span className="label-track text-[0.57rem] text-[#9A9692]">Image coming soon</span>
        </div>
      )}
    </div>
  );
}

export default function ApplicationsSection() {
  const [active, setActive] = useState("floors");
  const sectionRef = useRef<HTMLDivElement>(null);
  const inView = useInView(sectionRef, { once: true, margin: "-80px" });
  const current = applications.find((a) => a.id === active) || applications[0];

  return (
    <section className="section-padding bg-[#EDEAE3]" id="applications" aria-labelledby="applications-heading">
      <div className="container-site">
        <div ref={sectionRef} className="mb-14">
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            className="label-track mb-5"
          >
            05 — Applications
          </motion.p>
          <motion.h2
            id="applications-heading"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="heading-section text-[#1A1816]"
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
                    ? "border-[#C5C1B8] bg-[#F5F3EE]"
                    : "border-[#D5D1C8] hover:border-[#C5C1B8] hover:bg-[#E8E5DE]"
                }`}
                aria-pressed={active === app.id}
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
                  <g
                    className={`transition-colors duration-200 ${
                      active === app.id ? "text-[#4A4642]" : "text-[#9A9692] group-hover:text-[#7A7672]"
                    }`}
                  >
                    {app.svgIcon}
                  </g>
                </svg>
                <span
                  className={`heading-section text-base transition-colors duration-200 ${
                    active === app.id ? "text-[#1A1816]" : "text-[#7A7672] group-hover:text-[#4A4642]"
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
                <AppImage
                  src={current.imageSrc}
                  alt={`${current.name} — Lunocrete concrete application`}
                  svgIcon={current.svgIcon}
                />

                <h3 className="heading-section text-[#1A1816] text-2xl mb-4">{current.name}</h3>
                <p className="body-copy text-sm leading-relaxed">{current.description}</p>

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
