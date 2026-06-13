import type { Metadata } from "next";
import Link from "next/link";
import ContactSection from "@/components/home/ContactSection";

export const metadata: Metadata = {
  title: "Custom Design",
  description:
    "Develop a custom concrete or terrazzo surface with Lunocrete. Bespoke aggregate, colour, geometry and form for project-specific applications.",
};

const process = [
  { step: "01", name: "Initial Conversation", description: "Share your project brief, material intent and any reference imagery. We will discuss possibilities and ask the right questions." },
  { step: "02", name: "Material Direction", description: "We propose aggregate options, pigment directions and surface processes aligned to your project intent." },
  { step: "03", name: "Sample Development", description: "Physical samples are developed for your review and approval. Iteration is expected and welcomed." },
  { step: "04", name: "Specification", description: "Final mix, finish, dimension and protection specification is confirmed for production." },
  { step: "05", name: "Production", description: "Elements are cast, cured, finished and inspected before delivery to site." },
];

export default function CustomPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">Custom Design</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Develop a<br />Custom Surface
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-xl">
          For architects and designers who need a surface that exists only for their project.
          Custom aggregate, pigment, geometry and form — developed in close collaboration from
          first conversation to final delivery.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        {/* Custom process */}
        <section className="mb-20" aria-labelledby="custom-process-heading">
          <p className="label-track text-[#3A3A3A] mb-8" id="custom-process-heading">Custom Development Process</p>
          <div className="space-y-px bg-[#1C1C1C]">
            {process.map((p) => (
              <div key={p.step} className="bg-[#080808] p-7 md:p-10 grid grid-cols-1 md:grid-cols-[4rem_16rem_1fr] gap-4 md:gap-8 items-start hover:bg-[#0C0C0C] transition-colors">
                <p className="font-mono text-[0.62rem] text-[#2E2E2E] tracking-widest">{p.step}</p>
                <p className="heading-section text-[#E8E7E2] text-base">{p.name}</p>
                <p className="body-copy text-sm text-[#5A5A5A]">{p.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Capabilities */}
        <section className="mb-20 grid grid-cols-1 md:grid-cols-2 gap-6" aria-labelledby="custom-capabilities-heading">
          <p className="label-track text-[#3A3A3A] mb-8 col-span-full" id="custom-capabilities-heading">Capabilities</p>
          {[
            { name: "Aggregate Combinations", description: "Marble, granite, limestone, recycled glass, mineral fines — any combination developed to brief." },
            { name: "Custom Pigmentation", description: "Mineral pigments mixed to target colour. Development samples produced for approval." },
            { name: "Non-standard Dimensions", description: "Any tile or slab dimension is possible. Large format, irregular aspect ratios and bespoke sizes." },
            { name: "Geometric Forms", description: "Any polygon, curve-cut or irregular geometry. Custom moulds designed and fabricated in-house." },
            { name: "Custom Surface Texture", description: "Surface texture developed beyond standard finish directions. Tooled, bush-hammered, engraved or relief." },
            { name: "Integrated Precast", description: "Structural and architectural precast elements incorporating surface finish specification." },
          ].map((cap) => (
            <div key={cap.name} className="border border-[#1C1C1C] p-7 hover:border-[#2A2A2A] transition-colors">
              <h2 className="heading-section text-[#E8E7E2] text-lg mb-3">{cap.name}</h2>
              <p className="body-copy text-sm text-[#5A5A5A]">{cap.description}</p>
            </div>
          ))}
        </section>
      </div>

      {/* Form */}
      <ContactSection />
    </div>
  );
}
