import type { Metadata } from "next";
import Link from "next/link";
import { surfaceFinishes, finishTypes } from "@/data/finishes";

export const metadata: Metadata = {
  title: "Finishes & Materials",
  description:
    "Lunocrete surface finish directions — Standard, Travertine, Limestone, Luna and Vintage — and available finish processes.",
};

export default function FinishesPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">Finishes & Materials</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Surface Directions
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-xl">
          Five surface finish directions and four finish process types. Each surface direction
          defines a distinct material language — from uniform matte to coarse aggregate exposure.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        {/* Surface directions */}
        <section className="mb-20" aria-labelledby="directions-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="directions-heading">Five Surface Directions</p>
          <div className="space-y-px bg-[#1C1C1C]">
            {surfaceFinishes.map((finish, i) => (
              <div key={finish.id} className="bg-[#080808] p-7 md:p-10 grid grid-cols-1 md:grid-cols-[6rem_1fr_1fr] gap-6 items-start hover:bg-[#0C0C0C] transition-colors">
                <p className="font-mono text-[0.62rem] text-[#2E2E2E] tracking-widest">{String(i + 1).padStart(2, "0")}</p>
                <div>
                  <h2 className="heading-section text-[#E8E7E2] text-xl mb-3">{finish.name}</h2>
                  <p className="body-copy text-sm text-[#5A5A5A]">{finish.description}</p>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {finish.characteristics.map((c) => (
                    <span key={c} className="tag">{c}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Finish types */}
        <section className="mb-20" aria-labelledby="finish-types-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="finish-types-heading">Finish Process Types</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {finishTypes.map((ft) => (
              <div key={ft.id} className="border border-[#1C1C1C] p-6 hover:border-[#2A2A2A] transition-colors">
                <span className="text-[#3A3A3A] text-3xl block mb-4" aria-hidden="true">{ft.icon}</span>
                <h2 className="heading-section text-[#E8E7E2] text-lg mb-3">{ft.name}</h2>
                <p className="body-copy text-xs text-[#4A4A4A]">{ft.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Protection */}
        <section className="mb-20" aria-labelledby="protection-heading">
          <p className="label-track text-[#3A3A3A] mb-5" id="protection-heading">Surface Protection</p>
          <div className="border border-[#1C1C1C] p-8 max-w-3xl">
            <h2 className="heading-section text-[#E8E7E2] text-xl mb-4">Protection Systems</h2>
            <p className="body-copy text-sm text-[#5A5A5A] mb-5">
              Appropriate surface protection is recommended for architectural concrete depending on
              finish type, application environment and maintenance requirements. Available protection
              objectives include stain resistance, slip resistance enhancement and weather resistance.
            </p>
            <p className="body-copy text-xs text-[#3A3A3A] border-t border-[#1C1C1C] pt-4 mt-4">
              Specific protection system recommendations are provided with each product and are
              subject to application requirements. All performance objectives are subject to product
              specification, substrate conditions and application method. No legally binding
              performance claims are made.
            </p>
          </div>
        </section>

        {/* CTA */}
        <div className="border-t border-[#1C1C1C] pt-12 pb-20 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#E8E7E2] text-xl mb-2">Specify a Finish for Your Project</p>
            <p className="body-copy text-sm text-[#4A4A4A]">Request samples of any surface direction and finish combination.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?type=sample" className="btn-primary">Request a Sample</Link>
            <Link href="/collections" className="btn-outline">View Collections</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
