import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCollection } from "@/data/products";
import { finishTypes } from "@/data/finishes";

export const metadata: Metadata = {
  title: "Concrete Tiles",
  description:
    "Architectural concrete tiles for floors, walls and feature surfaces. Multiple finishes, geometries and aggregate options.",
};

const shapes = [
  { name: "Square", description: "Standard square format in various dimensions" },
  { name: "Rectangle", description: "Elongated formats for directional patterning" },
  { name: "Hexagon", description: "Six-sided geometric format for feature surfaces" },
  { name: "Decorative", description: "Selected decorative geometries" },
  { name: "Custom", description: "Project-specific shapes available to brief" },
];

export default function ConcreteTilesPage() {
  const products = getProductsByCollection("concrete-tiles");

  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      {/* Breadcrumb */}
      <div className="container-site pt-8 pb-4">
        <nav className="flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/collections" className="label-track text-[0.62rem] text-[#3A3A3A] hover:text-[#5A5A5A]">Collections</Link>
          <span className="text-[#2A2A2A]">/</span>
          <span className="label-track text-[0.62rem] text-[#5A5A5A]">Concrete Tiles</span>
        </nav>
      </div>

      {/* Page header */}
      <div className="container-site pb-14">
        <p className="label-track text-[#3A3A3A] mb-4">Collection</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Concrete Tiles
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-xl">
          Precision-cast architectural concrete tiles developed from proprietary aggregate mixes,
          controlled pigmentation and multi-stage surface finishing.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        {/* Products */}
        <section className="mb-20" aria-labelledby="products-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="products-heading">Concept Products</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <div key={product.id} className="border border-[#1C1C1C] p-6 hover:border-[#2A2A2A] transition-colors">
                {/* Image placeholder */}
                <div className="aspect-square img-placeholder mb-5 relative">
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <div className="w-16 h-16 rounded-full bg-[#252525] border border-[#3A3A3A]" />
                    <span className="label-track text-[0.55rem] text-[#2E2E2E]">Image coming soon</span>
                  </div>
                </div>
                <p className="font-mono text-[0.6rem] text-[#2E2E2E] tracking-widest mb-2">{product.code}</p>
                <h2 className="heading-section text-[#E8E7E2] text-lg mb-2">{product.name}</h2>
                <p className="body-copy text-xs text-[#4A4A4A] mb-4 line-clamp-3">{product.shortDescription}</p>
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {product.finishes.map((f) => (
                    <span key={f} className="tag capitalize">{f.replace("-", " ")}</span>
                  ))}
                </div>
                {/* Colours */}
                <div className="flex gap-2 mb-4">
                  {product.colours.map((c) => (
                    <div
                      key={c.name}
                      className="w-5 h-5 rounded-full border border-[#2A2A2A]"
                      style={{ background: c.hex || "#2A2A2A" }}
                      title={c.name}
                      role="img"
                      aria-label={c.name}
                    />
                  ))}
                </div>
                <div className="border-t border-[#1C1C1C] pt-4 flex items-center justify-between">
                  <span className="label-track text-[0.58rem] text-[#2E2E2E]">
                    {product.status === "concept" ? "Concept Product" : product.status}
                  </span>
                  <Link href="/contact?type=sample" className="btn-ghost text-[0.65rem]">
                    Request Sample
                  </Link>
                </div>
              </div>
            ))}
          </div>
          <p className="body-copy text-xs text-[#3A3A3A] mt-6">
            * All products shown are concept direction. Specifications to be confirmed. Contact us to discuss your requirements.
          </p>
        </section>

        {/* Shapes */}
        <section className="mb-20" aria-labelledby="shapes-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="shapes-heading">Available Shapes</p>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {shapes.map((shape) => (
              <div key={shape.name} className="border border-[#1C1C1C] p-5 text-center hover:border-[#2A2A2A] transition-colors">
                <div className="w-12 h-12 mx-auto mb-3 flex items-center justify-center">
                  {shape.name === "Square" && <svg viewBox="0 0 24 24" className="w-8 h-8"><rect x="3" y="3" width="18" height="18" fill="none" stroke="#5A5A5A" strokeWidth="1" /></svg>}
                  {shape.name === "Rectangle" && <svg viewBox="0 0 24 24" className="w-8 h-8"><rect x="2" y="5" width="20" height="14" fill="none" stroke="#5A5A5A" strokeWidth="1" /></svg>}
                  {shape.name === "Hexagon" && <svg viewBox="0 0 24 24" className="w-8 h-8"><polygon points="12,2 20,7 20,17 12,22 4,17 4,7" fill="none" stroke="#5A5A5A" strokeWidth="1" /></svg>}
                  {shape.name === "Decorative" && <svg viewBox="0 0 24 24" className="w-8 h-8"><path d="M12 2L8 8H2L7 13L5 20L12 16L19 20L17 13L22 8H16L12 2Z" fill="none" stroke="#5A5A5A" strokeWidth="1" /></svg>}
                  {shape.name === "Custom" && <svg viewBox="0 0 24 24" className="w-8 h-8"><circle cx="12" cy="12" r="9" fill="none" stroke="#5A5A5A" strokeWidth="1" strokeDasharray="2 2" /></svg>}
                </div>
                <p className="heading-section text-sm text-[#E8E7E2] mb-1">{shape.name}</p>
                <p className="body-copy text-[0.7rem] text-[#3A3A3A]">{shape.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Finishes */}
        <section className="mb-20" aria-labelledby="tile-finishes-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="tile-finishes-heading">Surface Finishes</p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {finishTypes.map((finish) => (
              <div key={finish.id} className="border border-[#1C1C1C] p-6 hover:border-[#2A2A2A] transition-colors">
                <span className="text-[#3A3A3A] text-2xl mb-4 block" aria-hidden="true">{finish.icon}</span>
                <p className="heading-section text-[#E8E7E2] text-base mb-2">{finish.name}</p>
                <p className="body-copy text-xs text-[#4A4A4A]">{finish.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <div className="border-t border-[#1C1C1C] pt-12 pb-20 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#E8E7E2] text-xl mb-2">Interested in Concrete Tiles?</p>
            <p className="body-copy text-sm text-[#4A4A4A]">Request a sample or discuss your project specification.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?type=sample" className="btn-primary">Request a Sample</Link>
            <Link href="/contact?type=project" className="btn-outline">Discuss a Project</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
