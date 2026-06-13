import type { Metadata } from "next";
import Link from "next/link";
import { collections } from "@/data/collections";

export const metadata: Metadata = {
  title: "Collections",
  description:
    "Browse the Lunocrete collections — concrete tiles, terrazzo, architectural accessories and custom surfaces.",
};

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      {/* Page header */}
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">Collections</p>
        <h1 className="heading-section text-[#E8E7E2] mb-6" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Material Collections
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-lg">
          Four material directions. Each developed from aggregate selection through
          to surface refinement.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)]" />

      {/* Collections list */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#1C1C1C]">
          {collections.map((collection, i) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative bg-[#080808] p-10 md:p-12 hover:bg-[#0E0E0E] transition-colors duration-300 block"
            >
              {/* Number */}
              <span className="font-mono text-[0.6rem] text-[#2E2E2E] tracking-widest block mb-6">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Image placeholder */}
              <div className="relative aspect-[3/2] img-placeholder mb-6 overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center opacity-20">
                  <span className="heading-display text-[#AEADA8] text-5xl">{collection.name.charAt(0)}</span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="label-track text-[0.55rem] text-[#2E2E2E]">Image coming soon</span>
                </div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-400" />
              </div>

              <h2 className="heading-section text-[#E8E7E2] text-2xl mb-3 group-hover:text-[#F0EFE9] transition-colors">
                {collection.name}
              </h2>
              <p className="body-copy text-sm text-[#4A4A4A] mb-4 line-clamp-2">
                {collection.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {collection.finishTags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[#3A3A3A] group-hover:text-[#AEADA8] transition-colors">
                <span className="label-track text-[0.65rem]">Explore Collection</span>
                <svg width="14" height="10" viewBox="0 0 14 10" fill="none" aria-hidden="true">
                  <path d="M8.5 1L13 5M13 5L8.5 9M13 5H1" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="container-site pb-20 text-center">
        <p className="body-copy text-sm text-[#4A4A4A] mb-6">
          Looking for something specific? We develop custom surfaces for project-specific requirements.
        </p>
        <Link href="/custom" className="btn-primary inline-flex">
          Develop a Custom Surface
        </Link>
      </div>
    </div>
  );
}
