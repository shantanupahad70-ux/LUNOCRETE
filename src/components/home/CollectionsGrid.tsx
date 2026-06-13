"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import Link from "next/link";
import { collections } from "@/data/collections";

function CollectionCard({
  collection,
  index,
}: {
  collection: (typeof collections)[0];
  index: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.12, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link href={`/collections/${collection.slug}`} className="block">
        {/* Image container */}
        <div className="relative overflow-hidden aspect-[4/5] mb-5">
          {/* Placeholder gradient — replace with actual product imagery */}
          <div
            className="absolute inset-0 img-placeholder transition-transform duration-700 ease-out group-hover:scale-105"
            style={{
              background: `linear-gradient(135deg, #${
                ["1A1A1A", "1C1C1C", "181818", "1E1E1E"][index % 4]
              } 0%, #252525 50%, #${
                ["1C1C1C", "1A1A1A", "1E1E1E", "181818"][index % 4]
              } 100%)`,
            }}
          >
            {/* Visual placeholder content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-30">
              <svg viewBox="0 0 120 120" className="w-20 h-20" aria-hidden="true">
                {index === 0 && (
                  // Concrete tiles — grid of squares
                  <>
                    <rect x="10" y="10" width="45" height="45" fill="none" stroke="#AEADA8" strokeWidth="1" />
                    <rect x="65" y="10" width="45" height="45" fill="none" stroke="#AEADA8" strokeWidth="1" />
                    <rect x="10" y="65" width="45" height="45" fill="none" stroke="#AEADA8" strokeWidth="1" />
                    <rect x="65" y="65" width="45" height="45" fill="none" stroke="#AEADA8" strokeWidth="1" />
                  </>
                )}
                {index === 1 && (
                  // Terrazzo — scattered chips
                  <>
                    <circle cx="25" cy="30" r="8" fill="#AEADA8" opacity="0.6" />
                    <circle cx="55" cy="20" r="5" fill="#AEADA8" opacity="0.4" />
                    <circle cx="80" cy="40" r="10" fill="#AEADA8" opacity="0.5" />
                    <circle cx="40" cy="65" r="6" fill="#AEADA8" opacity="0.45" />
                    <circle cx="90" cy="75" r="7" fill="#AEADA8" opacity="0.55" />
                    <circle cx="20" cy="90" r="9" fill="#AEADA8" opacity="0.4" />
                    <circle cx="65" cy="95" r="5" fill="#AEADA8" opacity="0.5" />
                    <circle cx="100" cy="25" r="4" fill="#AEADA8" opacity="0.35" />
                  </>
                )}
                {index === 2 && (
                  // Accessories — architectural elements
                  <>
                    <line x1="10" y1="50" x2="110" y2="50" stroke="#AEADA8" strokeWidth="8" />
                    <line x1="10" y1="70" x2="110" y2="70" stroke="#AEADA8" strokeWidth="8" />
                    <line x1="10" y1="90" x2="110" y2="90" stroke="#AEADA8" strokeWidth="8" />
                  </>
                )}
                {index === 3 && (
                  // Custom — orbital/compass
                  <>
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#AEADA8" strokeWidth="1" />
                    <circle cx="60" cy="60" r="35" fill="none" stroke="#AEADA8" strokeWidth="0.5" />
                    <line x1="60" y1="10" x2="60" y2="110" stroke="#AEADA8" strokeWidth="0.5" />
                    <line x1="10" y1="60" x2="110" y2="60" stroke="#AEADA8" strokeWidth="0.5" />
                    <circle cx="60" cy="60" r="4" fill="#AEADA8" />
                  </>
                )}
              </svg>
              <span className="label-track text-[0.58rem] text-[#AEADA8]">Image Coming Soon</span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500" />
          </div>

          {/* Collection number */}
          <div className="absolute top-4 left-4 font-mono text-[0.6rem] text-[#3A3A3A] tracking-widest">
            {String(index + 1).padStart(2, "0")}
          </div>

          {/* Tags on hover */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-400">
            {collection.finishTags.map((tag) => (
              <span key={tag} className="tag bg-[#080808]/80">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Card text */}
        <div>
          <h3 className="heading-section text-[#E8E7E2] text-xl mb-2 group-hover:text-[#F0EFE9] transition-colors">
            {collection.name}
          </h3>
          <p className="body-copy text-sm text-[#5A5A5A] leading-relaxed line-clamp-2">
            {collection.shortDescription}
          </p>
          <div className="mt-4 flex items-center gap-2 text-[#5A5A5A] group-hover:text-[#AEADA8] transition-colors">
            <span className="label-track text-[0.65rem]">Explore</span>
            <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
              <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

export default function CollectionsGrid() {
  const headingRef = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  return (
    <section className="section-padding bg-[#080808]" id="collections" aria-labelledby="collections-heading">
      <div className="container-site">
        {/* Section header */}
        <div ref={headingRef} className="mb-14 md:mb-18">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="label-track text-[#3A3A3A] mb-5"
          >
            02 — Collections
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              id="collections-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#E8E7E2]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              Material Collections
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={headingInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="body-copy max-w-sm text-sm text-[#5A5A5A]"
            >
              Four material directions. Each developed from aggregate selection through
              to surface refinement.
            </motion.p>
          </div>
        </div>

        {/* Collections grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {collections.map((collection, i) => (
            <CollectionCard key={collection.id} collection={collection} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
