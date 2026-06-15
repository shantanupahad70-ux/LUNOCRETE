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
  const ref    = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="group relative"
    >
      <Link href={`/collections/${collection.slug}`} className="block">
        {/* Image */}
        <div className="relative overflow-hidden aspect-[4/5] mb-5 border border-[#D5D1C8]">
          <div
            className="absolute inset-0 img-placeholder transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            style={{
              background: `linear-gradient(145deg, #${
                ["E0DDD5","DEDAD1","E4E0D8","D8D4CC"][index % 4]
              } 0%, #${
                ["CECCBF","CAC8BD","D0CEC6","C4C0B8"][index % 4]
              } 100%)`,
            }}
          >
            {/* Placeholder icon */}
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 opacity-40">
              <svg viewBox="0 0 120 120" className="w-16 h-16" aria-hidden="true">
                {index === 0 && (
                  <>
                    <rect x="10" y="10" width="45" height="45" fill="none" stroke="#7A7672" strokeWidth="1" />
                    <rect x="65" y="10" width="45" height="45" fill="none" stroke="#7A7672" strokeWidth="1" />
                    <rect x="10" y="65" width="45" height="45" fill="none" stroke="#7A7672" strokeWidth="1" />
                    <rect x="65" y="65" width="45" height="45" fill="none" stroke="#7A7672" strokeWidth="1" />
                  </>
                )}
                {index === 1 && (
                  <>
                    {[[25,30,8],[55,20,5],[80,40,10],[40,65,6],[90,75,7],[20,90,9],[65,95,5],[100,25,4]].map(([cx,cy,r],i) => (
                      <ellipse key={i} cx={cx} cy={cy} rx={r} ry={r*0.8} fill="#7A7672"
                               opacity={0.4+i*0.05} transform={`rotate(${i*25} ${cx} ${cy})`}/>
                    ))}
                  </>
                )}
                {index === 2 && (
                  <>
                    <line x1="10" y1="45" x2="110" y2="45" stroke="#7A7672" strokeWidth="7" strokeLinecap="square"/>
                    <line x1="10" y1="65" x2="110" y2="65" stroke="#7A7672" strokeWidth="7" strokeLinecap="square"/>
                    <line x1="10" y1="85" x2="110" y2="85" stroke="#7A7672" strokeWidth="7" strokeLinecap="square"/>
                  </>
                )}
                {index === 3 && (
                  <>
                    <circle cx="60" cy="60" r="50" fill="none" stroke="#7A7672" strokeWidth="0.8" />
                    <circle cx="60" cy="60" r="32" fill="none" stroke="#7A7672" strokeWidth="0.5" />
                    <line x1="60" y1="10" x2="60" y2="110" stroke="#7A7672" strokeWidth="0.5" />
                    <line x1="10" y1="60" x2="110" y2="60" stroke="#7A7672" strokeWidth="0.5" />
                    <circle cx="60" cy="60" r="3" fill="#7A7672" />
                  </>
                )}
              </svg>
              <span className="label-track text-[0.55rem]">Image Coming Soon</span>
            </div>

            {/* Hover overlay */}
            <div className="absolute inset-0 bg-[#1A1816]/0 group-hover:bg-[#1A1816]/12 transition-colors duration-500" />
          </div>

          {/* Index */}
          <div className="absolute top-3 left-4 font-mono text-[0.6rem] text-[#7A7672] tracking-widest">
            {String(index + 1).padStart(2, "0")}
          </div>

          {/* Tags on hover */}
          <div className="absolute bottom-4 left-4 right-4 flex flex-wrap gap-1.5 translate-y-3 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            {collection.finishTags.map((tag) => (
              <span key={tag} className="tag bg-[#F5F3EE]/90">{tag}</span>
            ))}
          </div>
        </div>

        {/* Card text */}
        <div>
          <h3 className="heading-section text-[#1A1816] text-xl mb-2 group-hover:text-[#4A4642] transition-colors">
            {collection.name}
          </h3>
          <p className="body-copy text-sm text-[#7A7672] leading-relaxed line-clamp-2">
            {collection.shortDescription}
          </p>
          <div className="mt-4 flex items-center gap-2 text-[#7A7672] group-hover:text-[#4A4642] transition-colors">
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
  const headingRef    = useRef<HTMLDivElement>(null);
  const headingInView = useInView(headingRef, { once: true, margin: "-60px" });

  return (
    <section
      className="section-padding bg-[#EDEAE3]"
      id="collections"
      aria-labelledby="collections-heading"
    >
      <div className="container-site">
        <div ref={headingRef} className="mb-14 md:mb-16">
          <motion.p
            initial={{ opacity: 0 }}
            animate={headingInView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6 }}
            className="label-track mb-5"
          >
            02 — Collections
          </motion.p>
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <motion.h2
              id="collections-heading"
              initial={{ opacity: 0, y: 30 }}
              animate={headingInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="heading-section text-[#1A1816]"
              style={{ fontSize: "clamp(2rem, 5vw, 4rem)" }}
            >
              Material Collections
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={headingInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
              className="body-copy max-w-sm text-sm"
            >
              Four material directions. Each developed from aggregate selection through
              to surface refinement.
            </motion.p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-10">
          {collections.map((collection, i) => (
            <CollectionCard key={collection.id} collection={collection} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
