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
    <div className="min-h-screen bg-[#F5F3EE] pt-24">
      {/* Page header */}
      <div className="container-site section-padding-sm">
        <p className="label-track mb-5">Collections</p>
        <h1 className="heading-section text-[#1A1816] mb-6" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Material Collections
        </h1>
        <p className="body-copy text-sm max-w-lg">
          Four material directions. Each developed from aggregate selection through
          to surface refinement.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)]" />

      {/* Collections list */}
      <div className="container-site py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-[#D5D1C8]">
          {collections.map((collection, i) => (
            <Link
              key={collection.id}
              href={`/collections/${collection.slug}`}
              className="group relative bg-[#F5F3EE] p-10 md:p-12 hover:bg-[#EDEAE3] transition-colors duration-300 block"
            >
              {/* Number */}
              <span className="font-mono text-[0.6rem] text-[#B8B4AC] tracking-widest block mb-6">
                {String(i + 1).padStart(2, "0")}
              </span>

              {/* Image placeholder */}
              <div className="relative aspect-[3/2] mb-6 overflow-hidden border border-[#D5D1C8]"
                style={{ background: `linear-gradient(145deg, #${["E0DDD5","DEDAD1","E4E0D8","D8D4CC"][i % 4]} 0%, #${["CECCBF","CAC8BD","D0CEC6","C4C0B8"][i % 4]} 100%)` }}>
                <div className="absolute inset-0 flex items-center justify-center opacity-30">
                  <span className="heading-display text-[#9A9692] text-5xl">{collection.name.charAt(0)}</span>
                </div>
                <div className="absolute bottom-3 right-3">
                  <span className="label-track text-[0.55rem]">Image coming soon</span>
                </div>
                <div className="absolute inset-0 bg-[#1A1816]/0 group-hover:bg-[#1A1816]/5 transition-colors duration-400" />
              </div>

              <h2 className="heading-section text-[#1A1816] text-2xl mb-3 group-hover:text-[#4A4642] transition-colors">
                {collection.name}
              </h2>
              <p className="body-copy text-sm mb-4 line-clamp-2">
                {collection.shortDescription}
              </p>
              <div className="flex flex-wrap gap-1.5 mb-5">
                {collection.finishTags.map((tag) => (
                  <span key={tag} className="tag">{tag}</span>
                ))}
              </div>
              <div className="flex items-center gap-2 text-[#9A9692] group-hover:text-[#4A4642] transition-colors">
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
        <p className="body-copy text-sm mb-6">
          Looking for something specific? We develop custom surfaces for project-specific requirements.
        </p>
        <Link href="/custom" className="btn-primary inline-flex">
          Develop a Custom Surface
        </Link>
      </div>
    </div>
  );
}
