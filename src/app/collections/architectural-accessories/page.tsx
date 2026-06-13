import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Architectural Accessories",
  description:
    "Stair treads, coping units, wall cladding, benches, planters and custom precast elements. Concrete as a complete architectural system.",
};

const accessories = [
  {
    name: "Stair Treads",
    description:
      "Precast concrete stair treads in matching aggregate and finish to tile collections. Structural durability with consistent surface expression.",
    icon: (
      <path d="M4 20h4v-4h4v-4h4v-4h4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    name: "Coping Units",
    description:
      "Architectural coping for wall tops, pool surrounds and landscape edging. Available in standard and custom profiles.",
    icon: (
      <path d="M2 8h20v3H2zM2 11v8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    ),
  },
  {
    name: "Wall Cladding",
    description:
      "Panel and tile systems for interior and exterior wall cladding. Consistent aggregate expression across horizontal and vertical surfaces.",
    icon: (
      <>
        <rect x="3" y="3" width="8" height="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <rect x="13" y="3" width="8" height="18" fill="none" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
  },
  {
    name: "Benches",
    description:
      "Precast concrete benches for public, commercial and landscape settings. Structural and surface-considered.",
    icon: (
      <>
        <path d="M4 14h16v4H4z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M6 14V10M18 14V10" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Planters",
    description:
      "Freestanding and integrated concrete planters for interior, terrace and landscape application. Drainage provision included.",
    icon: (
      <>
        <path d="M8 20h8l1-10H7L8 20z" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M12 10V5M9 8c0-2 1.5-4 3-4s3 2 3 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
  {
    name: "Custom Precast",
    description:
      "Bespoke precast elements developed to architectural brief. Sculptural, structural and surface-considered concrete for any application.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.2" strokeDasharray="2 2" />
        <path d="M12 8v8M8 12h8" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
      </>
    ),
  },
];

export default function AccessoriesPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site pt-8 pb-4">
        <nav className="flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/collections" className="label-track text-[0.62rem] text-[#3A3A3A] hover:text-[#5A5A5A]">Collections</Link>
          <span className="text-[#2A2A2A]">/</span>
          <span className="label-track text-[0.62rem] text-[#5A5A5A]">Architectural Accessories</span>
        </nav>
      </div>

      <div className="container-site pb-14">
        <p className="label-track text-[#3A3A3A] mb-4">Collection</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Architectural<br />Accessories
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-xl">
          Complementary architectural concrete systems that extend the Lunocrete material language
          from floor level through to urban furniture.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {accessories.map((acc, i) => (
            <div key={acc.name} className="border border-[#1C1C1C] p-7 hover:border-[#2A2A2A] transition-colors group">
              <div className="flex items-start gap-4 mb-5">
                <span className="font-mono text-[0.6rem] text-[#2E2E2E] tracking-widest pt-1">{String(i + 1).padStart(2, "0")}</span>
                <svg viewBox="0 0 24 24" className="w-6 h-6 text-[#3A3A3A] group-hover:text-[#5A5A5A] transition-colors flex-shrink-0" fill="none">
                  {acc.icon}
                </svg>
              </div>

              {/* Image placeholder */}
              <div className="aspect-[4/3] img-placeholder mb-5 relative">
                <div className="absolute inset-0 flex items-center justify-center opacity-15">
                  <svg viewBox="0 0 24 24" className="w-12 h-12 text-[#AEADA8]" fill="none">{acc.icon}</svg>
                </div>
                <div className="absolute bottom-2 right-2">
                  <span className="label-track text-[0.5rem] text-[#2E2E2E]">Image coming soon</span>
                </div>
              </div>

              <h2 className="heading-section text-[#E8E7E2] text-lg mb-3">{acc.name}</h2>
              <p className="body-copy text-xs text-[#4A4A4A] mb-4">{acc.description}</p>
              <div className="border-t border-[#1C1C1C] pt-4">
                <Link href="/contact?type=project" className="btn-ghost text-[0.65rem]">
                  Enquire
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="border border-[#1C1C1C] p-8 md:p-12 mb-16 bg-[#0E0E0E]">
          <p className="label-track text-[#3A3A3A] mb-4">Note</p>
          <p className="body-copy text-sm text-[#5A5A5A] max-w-2xl">
            All accessories are developed to match the aggregate, colour and finish of our tile
            collections, creating a coherent material expression across every dimension of a project.
            Custom formats, dimensions and profiles are available to architectural specification.
            All dimensions and specifications are subject to project discussion.
          </p>
        </div>

        <div className="border-t border-[#1C1C1C] pt-12 pb-20 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#E8E7E2] text-xl mb-2">Specify Accessories for Your Project</p>
            <p className="body-copy text-sm text-[#4A4A4A]">Custom formats, dimensions and profiles developed to brief.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?type=project" className="btn-primary">Discuss a Project</Link>
            <Link href="/custom" className="btn-outline">Custom Design</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
