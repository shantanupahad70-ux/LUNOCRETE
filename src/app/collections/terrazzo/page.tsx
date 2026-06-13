import type { Metadata } from "next";
import Link from "next/link";
import { getProductsByCollection } from "@/data/products";

export const metadata: Metadata = {
  title: "Terrazzo",
  description:
    "Cementitious and epoxy terrazzo tiles and slabs. Marble chips, natural stone, recycled glass — architectural surfaces with depth and movement.",
};

export default function TerrazzoPage() {
  const products = getProductsByCollection("terrazzo");

  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site pt-8 pb-4">
        <nav className="flex items-center gap-2" aria-label="Breadcrumb">
          <Link href="/collections" className="label-track text-[0.62rem] text-[#3A3A3A] hover:text-[#5A5A5A]">Collections</Link>
          <span className="text-[#2A2A2A]">/</span>
          <span className="label-track text-[0.62rem] text-[#5A5A5A]">Terrazzo</span>
        </nav>
      </div>

      <div className="container-site pb-14">
        <p className="label-track text-[#3A3A3A] mb-4">Collection</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Terrazzo
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-xl">
          Surface composition rather than surface coating. Each design developed through aggregate
          selection before a single tile is cast.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        {/* Products */}
        <section className="mb-20" aria-labelledby="terrazzo-products-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="terrazzo-products-heading">Concept Products</p>
          {products.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {products.map((product) => (
                <div key={product.id} className="border border-[#1C1C1C] p-6 hover:border-[#2A2A2A] transition-colors">
                  <div className="aspect-square img-placeholder mb-5 relative overflow-hidden">
                    {/* Terrazzo chip preview */}
                    <svg viewBox="0 0 300 300" className="absolute inset-0 w-full h-full" aria-hidden="true">
                      <rect width="300" height="300" fill="#1A1917" />
                      {[
                        [40,40,18,14], [90,60,14,11], [150,30,20,16], [220,50,16,12],
                        [260,30,12,9], [30,110,22,17], [85,140,16,12], [145,100,24,18],
                        [210,120,18,14], [265,105,14,11], [50,190,20,15], [110,210,14,10],
                        [175,185,28,21], [240,195,16,12], [270,180,10,8], [35,265,16,13],
                        [95,275,22,17], [160,260,18,14], [225,275,14,10], [265,255,12,9],
                      ].map(([x,y,rx,ry],i) => (
                        <ellipse key={i} cx={x} cy={y} rx={rx} ry={ry}
                          fill={`hsl(${[0,200,30][i%3]}, ${[0,0,6][i%3]}%, ${25+(i*11)%30}%)`}
                          stroke="#080808" strokeWidth="1.5"
                          transform={`rotate(${(i*47)%180} ${x} ${y})`} />
                      ))}
                      <rect x="0" y="0" width="300" height="4" fill="#F0EFE9" opacity="0.05" />
                    </svg>
                    <div className="absolute bottom-3 right-3">
                      <span className="label-track text-[0.55rem] text-[#2E2E2E]">Concept visual</span>
                    </div>
                  </div>
                  <p className="font-mono text-[0.6rem] text-[#2E2E2E] tracking-widest mb-2">{product.code}</p>
                  <h2 className="heading-section text-[#E8E7E2] text-lg mb-2">{product.name}</h2>
                  <p className="body-copy text-xs text-[#4A4A4A] mb-4 line-clamp-3">{product.shortDescription}</p>
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {product.aggregates?.map((a) => (
                      <span key={a} className="tag">{a}</span>
                    ))}
                  </div>
                  <div className="border-t border-[#1C1C1C] pt-4">
                    <Link href="/contact?type=sample" className="btn-ghost text-[0.65rem]">
                      Request Sample
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="border border-[#1C1C1C] p-12 text-center">
              <p className="heading-section text-[#3A3A3A] text-xl mb-3">Terrazzo Range Coming Soon</p>
              <p className="body-copy text-sm text-[#3A3A3A] max-w-sm mx-auto mb-6">
                Our terrazzo collection is under development. Contact us to discuss your requirements or join our specification list.
              </p>
              <Link href="/contact?type=project" className="btn-outline inline-flex">Contact Us</Link>
            </div>
          )}
        </section>

        {/* Systems overview */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-6" aria-labelledby="terrazzo-systems-heading">
          <p className="label-track text-[#3A3A3A] mb-8 col-span-full" id="terrazzo-systems-heading">Two Systems</p>
          {[
            {
              name: "Cementitious Terrazzo",
              description: "Traditional cement matrix with selected aggregate. Polished to reveal depth and aggregate movement. Suitable for floors and internal wall applications.",
              chips: ["Marble chips", "Natural stone", "Recycled glass", "Mineral fines"],
            },
            {
              name: "Epoxy Terrazzo",
              description: "Resin-based matrix for enhanced chemical and moisture resistance. Capable of thinner sections and high-lustre polished finishes. Interior application.",
              chips: ["Thin-set capable", "High resistance", "Strong colour clarity", "Interior focus"],
            },
          ].map((sys) => (
            <div key={sys.name} className="border border-[#1C1C1C] p-8 hover:border-[#2A2A2A] transition-colors">
              <h2 className="heading-section text-[#E8E7E2] text-xl mb-4">{sys.name}</h2>
              <p className="body-copy text-sm text-[#5A5A5A] mb-5">{sys.description}</p>
              <div className="flex flex-wrap gap-1.5">
                {sys.chips.map((c) => <span key={c} className="tag">{c}</span>)}
              </div>
            </div>
          ))}
        </section>

        <div className="border-t border-[#1C1C1C] pt-12 pb-20 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#E8E7E2] text-xl mb-2">Specify Terrazzo for Your Project</p>
            <p className="body-copy text-sm text-[#4A4A4A]">Discuss aggregate options, formats and custom compositions.</p>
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
