import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Lunocrete project applications — residential, hospitality, commercial, landscape and custom.",
};

const categories = ["All", "Residential", "Hospitality", "Commercial", "Landscape", "Urban", "Custom"];

const placeholderProjects = [
  {
    id: "p1",
    title: "Material Study — Luna Finish",
    category: "Concept Application",
    description: "Surface study exploring the Luna finish across varying light conditions.",
    tag: "Concrete Tiles",
  },
  {
    id: "p2",
    title: "Terrazzo Application — Hospitality",
    category: "Visualisation",
    description: "Terrazzo flooring visualisation for a hospitality reception environment.",
    tag: "Terrazzo",
  },
  {
    id: "p3",
    title: "Exterior Cladding — Residential",
    category: "Material Study",
    description: "Wall cladding study for a contemporary residential facade.",
    tag: "Concrete Tiles",
  },
  {
    id: "p4",
    title: "Landscape Steps & Coping",
    category: "Concept Application",
    description: "Stair tread and coping system for a landscape project.",
    tag: "Accessories",
  },
  {
    id: "p5",
    title: "Urban Bench — Public Space",
    category: "Concept Application",
    description: "Precast concrete bench for a public plaza setting.",
    tag: "Accessories",
  },
  {
    id: "p6",
    title: "Custom Surface — Retail",
    category: "Project Image Coming Soon",
    description: "Bespoke aggregate and pigment development for a retail floor specification.",
    tag: "Custom",
  },
];

export default function ProjectsPage() {
  return (
    <div className="min-h-screen bg-[#F5F3EE] pt-24">
      <div className="container-site section-padding-sm">
        <p className="label-track mb-5">Projects</p>
        <h1 className="heading-section text-[#1A1816] mb-5" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
          Applications
        </h1>
        <p className="body-copy text-sm max-w-lg">
          Material studies, concept applications and project imagery. Project photography
          will be added as Lunocrete installations are completed.
        </p>
      </div>

      <hr className="rule-line mx-[clamp(1.5rem,5vw,5rem)] mb-10" />

      {/* Category filter */}
      <div className="container-site mb-12">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`label-track text-[0.65rem] px-4 py-2 border transition-colors duration-200 ${
                cat === "All"
                  ? "border-[#9A9692] text-[#1A1816]"
                  : "border-[#D5D1C8] text-[#9A9692] hover:border-[#C5C1B8] hover:text-[#7A7672]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Projects grid */}
      <div className="container-site mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {placeholderProjects.map((project) => (
            <div key={project.id} className="group border border-[#D5D1C8] hover:border-[#C5C1B8] transition-colors">
              {/* Image placeholder */}
              <div className="aspect-[4/3] relative overflow-hidden"
                style={{ background: "linear-gradient(135deg, #E0DDD5 0%, #CECCBF 100%)" }}>
                <div className="absolute inset-0 flex flex-col items-end justify-end p-4">
                  <span className="tag bg-[#F5F3EE]/90">{project.category}</span>
                </div>
                <div className="absolute inset-0 bg-[#1A1816]/0 group-hover:bg-[#1A1816]/5 transition-colors duration-400" />
              </div>

              <div className="p-6">
                <p className="label-track text-[0.6rem] mb-2">{project.tag}</p>
                <h2 className="heading-section text-[#1A1816] text-base mb-2">{project.title}</h2>
                <p className="body-copy text-xs">{project.description}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="body-copy text-xs text-[#B8B4AC] mt-6">
          * All images shown are concept applications and material studies. Not images of completed Lunocrete installations unless marked otherwise.
        </p>
      </div>

      {/* CTA */}
      <div className="bg-[#EDEAE3] border-t border-[#D5D1C8]">
        <div className="container-site py-16 flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <p className="heading-section text-[#1A1816] text-xl mb-2">Specify Lunocrete for Your Project</p>
            <p className="body-copy text-sm">We work with architects and designers from early specification through to delivery.</p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact?type=project" className="btn-primary">Discuss a Project</Link>
            <Link href="/contact?type=sample" className="btn-outline">Request a Sample</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
