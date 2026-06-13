import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Downloads",
  description: "Download Lunocrete product information, technical guidance and care instructions.",
};

const downloads = [
  {
    category: "Catalogue",
    items: [
      { name: "Lunocrete Product Catalogue", type: "PDF", status: "Coming soon", description: "Full product catalogue with collection overview, finish options and specification guidance." },
      { name: "Terrazzo Collection Overview", type: "PDF", status: "Coming soon", description: "Terrazzo systems, chip options and format guide." },
    ],
  },
  {
    category: "Technical",
    id: "technical",
    items: [
      { name: "Concrete Tile — General Specification", type: "PDF", status: "Coming soon", description: "General product specification template for specifying concrete tiles." },
      { name: "Terrazzo — Technical Data", type: "PDF", status: "Coming soon", description: "Technical data for cementitious and epoxy terrazzo systems." },
      { name: "Surface Protection Guide", type: "PDF", status: "Coming soon", description: "Protection system options and application guidance for Lunocrete surfaces." },
    ],
  },
  {
    category: "Installation",
    items: [
      { name: "Tile Installation Guide", type: "PDF", status: "Coming soon", description: "General installation guidance for Lunocrete concrete tile products." },
      { name: "Stair Tread Installation", type: "PDF", status: "Coming soon", description: "Specific guidance for precast stair tread installation." },
    ],
  },
  {
    category: "Care & Maintenance",
    items: [
      { name: "Concrete Tile — Care Guide", type: "PDF", status: "Coming soon", description: "Maintenance guidance for polished, honed and matte concrete tile surfaces." },
      { name: "Terrazzo — Care Guide", type: "PDF", status: "Coming soon", description: "Maintenance guidance for cementitious and epoxy terrazzo." },
    ],
  },
];

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-[#080808] pt-24">
      <div className="container-site section-padding-sm">
        <p className="label-track text-[#3A3A3A] mb-5">Downloads</p>
        <h1 className="heading-section text-[#E8E7E2] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Technical Resources
        </h1>
        <p className="body-copy text-sm text-[#5A5A5A] max-w-lg">
          Product catalogues, technical data, installation guidance and care documentation.
          Documents will be published as specifications are confirmed.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-16" />

      <div className="container-site">
        {downloads.map((section) => (
          <section key={section.category} className="mb-14" id={section.id} aria-labelledby={`dl-${section.category}`}>
            <p className="label-track text-[#3A3A3A] mb-6" id={`dl-${section.category}`}>{section.category}</p>
            <div className="space-y-px bg-[#1C1C1C]">
              {section.items.map((item) => (
                <div key={item.name} className="bg-[#080808] p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 hover:bg-[#0C0C0C] transition-colors">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <p className="heading-section text-[#E8E7E2] text-base">{item.name}</p>
                      <span className="tag">{item.type}</span>
                    </div>
                    <p className="body-copy text-xs text-[#4A4A4A]">{item.description}</p>
                  </div>
                  <div className="flex-shrink-0">
                    <span className="label-track text-[0.62rem] text-[#2E2E2E]">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}

        {/* Request documents */}
        <div className="border border-[#1C1C1C] p-8 md:p-10 mb-16 bg-[#0E0E0E]">
          <p className="label-track text-[#3A3A3A] mb-3">Need Technical Documentation Now?</p>
          <p className="body-copy text-sm text-[#5A5A5A] max-w-xl mb-6">
            If you need specific technical data for a project specification, contact us directly.
            We can provide available documentation and advise on specification requirements.
          </p>
          <Link href="/contact?type=project" className="btn-primary inline-flex">Contact Us</Link>
        </div>
      </div>
    </div>
  );
}
