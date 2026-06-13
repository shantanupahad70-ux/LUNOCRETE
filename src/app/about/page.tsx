import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "About",
  description:
    "About Lunocrete LLP — vision, mission, values and the material story behind our architectural concrete surfaces.",
};

const processSteps = [
  { step: "01", name: "Material Selection" },
  { step: "02", name: "Mix Development" },
  { step: "03", name: "Casting" },
  { step: "04", name: "Curing" },
  { step: "05", name: "Surface Refinement" },
  { step: "06", name: "Inspection" },
  { step: "07", name: "Protection" },
  { step: "08", name: "Delivery" },
];

const values = [
  {
    name: "Innovation",
    description: "Pioneering advanced precast and finishing techniques to unlock concrete's full design potential.",
  },
  {
    name: "Sustainability",
    description: "Developing durable, considered material systems with long lifecycle performance.",
  },
  {
    name: "Craftsmanship",
    description: "Maintaining an obsessive focus on colour, detailing, texture and finish.",
  },
  {
    name: "Collaboration",
    description: "Working closely with architects and designers to translate ideas into buildable material solutions.",
  },
  {
    name: "Reliability",
    description: "Delivering consistent quality, dependable performance and carefully controlled production.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      {/* Header */}
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">About</p>
        <h1 className="heading-section text-[#E8E7E2] mb-6" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Lunocrete LLP
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-lg">
          An architectural concrete and terrazzo brand developing surfaces that combine
          lasting strength with visual depth.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)]" />

      <div className="container-site">
        {/* Vision + Mission */}
        <section className="section-padding-sm grid grid-cols-1 lg:grid-cols-2 gap-12 border-b border-[#1C1C1C]" aria-labelledby="vision-heading">
          <div>
            <p className="label-track text-[#3A3A3A] mb-4">Vision</p>
            <p id="vision-heading" className="body-copy text-sm text-[#7A7975] leading-relaxed max-w-lg">
              To sustainably integrate concrete into the design of spaces by combining high-quality
              finishing, uncompromising strength and striking visual appeal. Lunocrete helps architects
              and designers unlock the potential of concrete across floors, walls and architectural
              elements without compromising performance or design intent.
            </p>
          </div>
          <div>
            <p className="label-track text-[#3A3A3A] mb-4">Mission</p>
            <p className="body-copy text-sm text-[#7A7975] leading-relaxed max-w-lg">
              We craft and deliver premium precast solutions — from terrazzo tiles to urban
              furniture — with an emphasis on precision finishing, structural durability and
              aesthetic excellence for architects, designers and forward-looking urban projects.
            </p>
          </div>
        </section>

        {/* Material story */}
        <section className="section-padding-sm border-b border-[#1C1C1C]" id="material-story" aria-labelledby="material-story-heading">
          <p className="label-track text-[#3A3A3A] mb-5">Material Story</p>
          <h2 id="material-story-heading" className="heading-section text-[#E8E7E2] mb-8" style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}>
            From Aggregate<br /><span className="text-[#4A4A4A]">to Architecture</span>
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-12">
            <p className="body-copy text-sm text-[#5A5A5A]">
              Lunocrete products begin as a material decision — which aggregates, which pigments,
              which surface process. The finished surface is not a coating applied over concrete.
              It is the concrete itself, refined through multiple stages until the material reveals
              its designed character.
            </p>
            <p className="body-copy text-sm text-[#5A5A5A]">
              Proprietary mix-design development ensures colour consistency and surface
              performance across batches. Premium aggregates — selected for particle shape, size
              and visual contribution — are combined with controlled mineral pigments and
              processed through precision moulding, careful curing and multi-stage surface finishing.
            </p>
          </div>
          {/* Process overview */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {processSteps.map((s) => (
              <div key={s.step} className="border-t border-[#1C1C1C] pt-4">
                <p className="font-mono text-[0.58rem] text-[#2E2E2E] tracking-widest mb-2">{s.step}</p>
                <p className="heading-section text-[#3A3A3A] text-xs">{s.name}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values */}
        <section className="section-padding-sm border-b border-[#1C1C1C]" aria-labelledby="values-heading">
          <p className="label-track text-[#3A3A3A] mb-5">Core Values</p>
          <h2 id="values-heading" className="sr-only">Our Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {values.map((v) => (
              <div key={v.name} className="border-t border-[#1C1C1C] pt-5">
                <p className="heading-section text-[#E8E7E2] text-base mb-3">{v.name}</p>
                <p className="body-copy text-xs text-[#4A4A4A]">{v.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Sustainability */}
        <section className="section-padding-sm" id="sustainability" aria-labelledby="sustainability-heading">
          <p className="label-track text-[#3A3A3A] mb-5">Sustainability</p>
          <h2 id="sustainability-heading" className="heading-section text-[#E8E7E2] mb-8" style={{ fontSize: "clamp(1.8rem, 4vw, 3.5rem)" }}>
            Material Considered
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-10">
            <p className="body-copy text-sm text-[#5A5A5A]">
              Lunocrete approaches material responsibility through durability, longevity and
              considered material selection. A surface that lasts for decades replaces a surface
              that requires repeated replacement — this is the most meaningful environmental
              position a material product can take.
            </p>
            <p className="body-copy text-sm text-[#5A5A5A]">
              Where project briefs call for it, recycled glass aggregate and selected recycled
              materials can be incorporated into terrazzo and concrete mixes. Made-to-order
              production minimises unnecessary stock and waste. Local manufacturing opportunities
              are pursued where feasible.
            </p>
          </div>
          <div className="border border-[#1C1C1C] p-6 max-w-2xl">
            <p className="label-track text-[0.6rem] text-[#3A3A3A] mb-3">Note on Environmental Claims</p>
            <p className="body-copy text-xs text-[#3A3A3A]">
              Lunocrete does not make unsupported numerical carbon claims or reference unverified
              environmental certifications. Our sustainability position is communicated through
              material honesty, durability and considered production. Specific environmental
              performance data will be published when independently verified.
            </p>
          </div>
        </section>
      </div>

      {/* CTA */}
      <div className="bg-[#0C0C0C] border-t border-[#1C1C1C]">
        <div className="container-site py-16 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#E8E7E2] text-xl mb-2">Work with Lunocrete</p>
            <p className="body-copy text-sm text-[#4A4A4A]">Discuss a project, develop a custom surface or request material samples.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn-primary">Get in Touch</Link>
            <Link href="/collections" className="btn-outline">View Collections</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
